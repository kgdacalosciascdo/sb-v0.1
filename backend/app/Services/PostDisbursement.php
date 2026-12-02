<?php

namespace App\Services;

use App\Models\AuditLog;
use App\Models\CashAccount;
use App\Models\CollectionReceipt;
use App\Models\Company;
use App\Models\Disbursement;
use App\Models\DisbursementObligation;
use App\Models\DisbursementPayee;
use App\Models\DocumentSequence;
use App\Models\Purchase;
use App\Models\PurchaseOrder;
use App\Models\Supplier;
use App\Support\Money;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class PostDisbursement
{
    public const PAYEE_KINDS = [
        'supplier' => ['supplier'],
        'expense' => ['supplier', 'external'],
        'owner_withdrawal' => ['owner'],
        'supplier_advance' => ['supplier'],
        'employee_advance' => ['employee'],
        'employee_loan' => ['employee'],
        'employee_benefit' => ['employee'],
        'deposit' => ['supplier', 'external'],
        'loan_repayment' => ['lender'],
        'card_payment' => ['lender'],
        'customer_refund' => ['customer'],
        'tax' => ['agency'],
        'contribution' => ['agency'],
        'general' => ['supplier', 'external', 'employee', 'owner', 'agency', 'lender', 'customer'],
    ];

    public const SOURCE_PURPOSES = ['expense', 'loan_repayment', 'card_payment', 'customer_refund', 'tax', 'contribution'];

    public const REFUND_TYPES = ['overpayment', 'advance', 'credit_note', 'deposit'];

    public const TAX_TYPES = ['income', 'vat', 'percentage', 'ewt', 'compensation', 'fwt'];

    public const CONTRIBUTION_TYPES = ['sss', 'philhealth', 'pagibig'];

    public const ACCOUNT_TITLES = ['other_receivables', 'other_expense'];

    public const LOAN_PARTS = ['principal', 'interest', 'fees', 'penalties'];

    public function __construct(private RecordSupplierPayment $supplierPayments, private ReceiveCustomerPayment $collections) {}

    public function records(Company $company): Builder
    {
        return Disbursement::query()->where('company_id', $company->id);
    }

    public function payees(Company $company): array
    {
        $registered = DisbursementPayee::query()->where('company_id', $company->id)->where('is_active', true)->get()
            ->map(fn ($payee) => ['key' => 'payee:'.$payee->id, 'name' => $payee->name, 'code' => $payee->code, 'kind' => $payee->kind]);
        $suppliers = Supplier::query()->where('company_id', $company->id)->where('is_active', true)->get()
            ->map(fn ($supplier) => ['key' => 'supplier:'.$supplier->id, 'name' => $supplier->name, 'code' => $supplier->code, 'kind' => 'supplier']);
        $customers = collect($this->collections->bootstrap($company)['customers'])
            ->map(fn ($customer) => ['key' => $customer['key'], 'name' => $customer['name'], 'code' => $customer['code'], 'kind' => 'customer']);

        return $registered->concat($suppliers)->concat($customers)->sortBy('name')->values()->all();
    }

    public function bootstrap(Company $company): array
    {
        return [
            'payees' => $this->payees($company),
            'accounts' => CashAccount::query()->where('company_id', $company->id)->where('is_active', true)->orderBy('name')->get(['id', 'name', 'payment_methods']),
            'today' => now($company->timezone)->toDateString(),
        ];
    }

    public function context(Company $company, string $purpose, string $payee, string $date): array
    {
        $documents = [];
        $orders = [];
        $prior = $this->records($company)->where('status', 'posted')->where('purpose', $purpose)->where('payee_key', $payee);
        $balance = (int) $prior->sum('open_cents');
        if ($purpose === 'owner_withdrawal') {
            $year = substr($date, 0, 4);
            $balance = (int) $prior->whereBetween('payment_date', [$year.'-01-01', $year.'-12-31'])->sum('amount_cents');
        }
        if ($purpose === 'general') {
            $balance = (int) $this->records($company)->where('status', 'posted')->where('purpose', 'general')
                ->where('snapshot->details->recoverable_from', $payee)->sum('open_cents');
        }
        if ($purpose === 'supplier_advance') {
            $supplierId = substr($payee, strlen('supplier:'));
            $orders = PurchaseOrder::query()->where('company_id', $company->id)->where('supplier_id', $supplierId)
                ->orderByDesc('ordered_on')->get(['id', 'number'])->toArray();
            $balance += (int) $this->records($company)->where('status', 'posted')->where('purpose', 'supplier')->where('payee_key', $payee)->sum('open_cents');
        }
        if ($purpose === 'supplier') {
            $documents = DB::table('payable_open_items as i')->join('purchases as p', 'p.id', '=', 'i.purchase_id')
                ->where('i.company_id', $company->id)->where('p.company_id', $company->id)
                ->where('p.supplier_id', substr($payee, strlen('supplier:')))->where('i.outstanding_cents', '>', 0)
                ->whereDate('p.purchase_date', '<=', $date)
                ->get(['p.id', 'p.purchase_number as number', 'p.supplier_invoice_number as description', 'p.purchase_date as document_date',
                    'i.due_date', 'p.total_cents as original_cents', 'i.outstanding_cents as balance_cents'])->toArray();
        }
        if (in_array($purpose, self::SOURCE_PURPOSES, true)) {
            $documents = DisbursementObligation::query()->where('company_id', $company->id)->where('purpose', $purpose)
                ->where('payee_key', $payee)->where('balance_cents', '>', 0)->whereDate('document_date', '<=', $date)->get()->toArray();
        }
        if ($purpose === 'customer_refund') {
            $documents = [...$documents, ...$this->receiptBalances($company, $payee, $date)];
        }

        return ['documents' => $documents, 'orders' => $orders, 'balance_cents' => $balance];
    }

    private function receiptBalances(Company $company, string $payee, string $date): array
    {
        return CollectionReceipt::query()->where('company_id', $company->id)->where('customer_key', $payee)
            ->where('unapplied_cents', '>', 0)->whereDate('receipt_date', '<=', $date)
            ->withSum('refunds', 'amount_cents')->get()
            ->map(fn ($receipt) => [
                'id' => $receipt->id, 'number' => $receipt->receipt_number, 'subtype' => 'overpayment',
                'document_date' => $receipt->receipt_date->toDateString(), 'description' => 'Unapplied customer payment',
                'original_cents' => $receipt->unapplied_cents,
                'balance_cents' => $receipt->unapplied_cents - (int) $receipt->refunds_sum_amount_cents,
            ])->filter(fn ($item) => $item['balance_cents'] > 0)->values()->all();
    }

    public function save(Company $company, array $data, string $key, ?array $attachment): array
    {
        $hash = hash('sha256', json_encode([$data, $attachment], JSON_THROW_ON_ERROR));

        return DB::transaction(function () use ($company, $data, $key, $hash, $attachment): array {
            Company::query()->whereKey($company->id)->lockForUpdate()->firstOrFail();
            $existing = $this->records($company)->where('submission_key', $key)->first();
            if ($existing) {
                abort_unless(hash_equals($existing->request_hash, $hash), 409, 'This submission key was already used for a different disbursement.');

                return [$existing, true];
            }

            $record = isset($data['draft_id'])
                ? $this->records($company)->where('status', 'draft')->findOrFail($data['draft_id'])
                : new Disbursement(['company_id' => $company->id]);
            $purpose = $data['purpose'];
            $payee = collect($this->payees($company))->firstWhere('key', $data['payee_key']);
            self::ensure($payee !== null && in_array($payee['kind'], self::PAYEE_KINDS[$purpose], true), 'payee_key', 'Select an eligible payee.');
            $account = $this->supplierPayments->account($company, $data['cash_account_id'], $data['method']);
            $date = $data['payment_date'];
            $posted = $data['status'] === 'posted';
            $details = array_filter($data['details'] ?? [], fn ($value) => $value !== null);
            $amount = Money::cents($data['amount'] ?? '0');
            if ($purpose === 'loan_repayment') {
                $amount = 0;
                foreach (self::LOAN_PARTS as $part) {
                    $details[$part] = Money::cents($details[$part] ?? '0');
                    $amount += $details[$part];
                }
            }
            $applied = 0;
            $open = 0;
            $number = null;
            $documents = [];
            $sourceNumber = null;
            if ($posted) {
                self::ensure($date <= now($company->timezone)->toDateString(), 'payment_date', 'A posted disbursement cannot have a future release date.');
                self::ensure($amount > 0, 'amount', 'Enter a positive payment amount.');
                self::ensure($data['method'] === 'Cash' || ! empty($data['reference']), 'reference', 'Enter the payment reference or check number.');
                $context = $this->context($company, $purpose, $payee['key'], $date);
                if (in_array($purpose, ['supplier', 'expense'], true)) {
                    [$applied, $documents] = $this->allocate($company, $data, $context['documents'], $amount);
                    $open = $purpose === 'supplier' ? $amount - $applied : 0;
                    self::ensure($purpose === 'supplier' || $applied === $amount, 'allocations', 'Apply the full expense payment to recorded bills.');
                } else {
                    [$open, $sourceNumber, $documents] = $this->applyOtherPayment($company, $purpose, $details, $context, $amount);
                    $applied = array_sum(array_column($documents, 'applied_cents'));
                }
                $sequence = DocumentSequence::query()->firstOrCreate(
                    ['company_id' => $company->id, 'document_type' => 'disbursement'],
                    ['prefix' => 'DIS', 'next_number' => 1],
                );
                $number = $sequence->prefix.'-'.str_pad((string) $sequence->next_number, 6, '0', STR_PAD_LEFT);
                $sequence->increment('next_number');
            }

            $oldAttachment = $record->snapshot['attachment'] ?? null;
            $attachmentInfo = $attachment ? array_intersect_key($attachment, array_flip(['name', 'mime'])) : $oldAttachment;
            $record->fill([
                'cash_account_id' => $account->id, 'submission_key' => $key, 'request_hash' => $hash,
                'number' => $number, 'status' => $data['status'], 'purpose' => $purpose, 'payee_key' => $payee['key'],
                'refund_receipt_id' => $posted && $purpose === 'customer_refund' && $details['subtype'] === 'overpayment' ? $details['source_id'] : null,
                'payment_date' => $date, 'amount_cents' => $amount, 'open_cents' => $open,
                'cash_out_cents' => $posted ? $amount - ($purpose === 'supplier' ? $applied : 0) : 0,
                'snapshot' => [
                    'payee' => $payee, 'method' => $data['method'], 'account_name' => $account->name,
                    'reference' => $data['reference'] ?? '', 'notes' => $data['notes'] ?? '',
                    'details' => $details, 'source_number' => $sourceNumber, 'allocations' => $data['allocations'] ?? [],
                    'applied_documents' => $documents, 'applied_cents' => $applied, 'attachment' => $attachmentInfo,
                ],
            ])->save();
            if ($attachment) {
                DB::table('disbursement_attachments')->updateOrInsert(['disbursement_id' => $record->id], $attachment);
            }
            if ($posted) {
                AuditLog::query()->create([
                    'company_id' => $company->id, 'correlation_id' => $key, 'event_type' => 'disbursement.posted',
                    'subject_type' => 'disbursement', 'subject_id' => $record->id, 'occurred_at' => now(),
                    'metadata' => ['number' => $number, 'purpose' => $purpose, 'amount_cents' => $amount, 'applied_cents' => $applied],
                ]);
            }

            return [$record, false];
        }, 3);
    }

    private function allocate(Company $company, array $data, array $documents, int $amount): array
    {
        $available = collect($documents)->keyBy(fn ($document) => data_get($document, 'id'));
        $allocations = $data['allocations'] ?? [];
        $applied = 0;
        $results = [];
        $supplier = $data['purpose'] === 'supplier';
        self::ensure(count($allocations) > 0, 'allocations', 'Select at least one open balance.');
        foreach ($allocations as $allocation) {
            $document = (array) $available->get($allocation['id']);
            $value = Money::cents($allocation['amount']);
            self::ensure($value <= ($document['balance_cents'] ?? 0), 'allocations', 'An allocation exceeds the current balance or the document is no longer eligible.');
            $applied += $value;
            self::ensure($applied <= $amount, 'allocations', 'Applied amounts exceed the payment amount.');
            if ($supplier) {
                $purchase = Purchase::query()->where('company_id', $company->id)->findOrFail($allocation['id']);
                [$payment] = $this->supplierPayments->handle($company, $purchase, [
                    'amount' => Money::decimal($value), 'cash_account_id' => $data['cash_account_id'], 'method' => $data['method'],
                    'reference' => $data['reference'] ?? '', 'payment_date' => $data['payment_date'],
                ], (string) Str::uuid());
                $document['supplier_payment_id'] = $payment->id;
            } else {
                $this->reduceObligation($company, $document['id'], $value);
            }
            $results[] = [...$document, 'applied_cents' => $value, 'remaining_cents' => $document['balance_cents'] - $value];
        }

        return [$applied, $results];
    }

    private function applyOtherPayment(Company $company, string $purpose, array $details, array $context, int $amount): array
    {
        $sourceNumber = null;
        $documents = [];
        if (in_array($purpose, self::SOURCE_PURPOSES, true)) {
            $source = collect($context['documents'])->firstWhere('id', $details['source_id'] ?? null);
            self::ensure($source !== null, 'details.source_id', 'Select an eligible open source transaction.');
            if (in_array($purpose, ['tax', 'contribution', 'customer_refund'], true)) {
                self::ensure($source['subtype'] === ($details['subtype'] ?? null), 'details.subtype', 'The source does not match the selected type.');
            }
            if (in_array($purpose, ['tax', 'contribution'], true)) {
                self::ensure($source['period'] === ($details['period'] ?? null), 'details.period', 'The source does not match the selected period.');
            }
            $reduction = $purpose === 'loan_repayment' ? $details['principal'] : $amount;
            self::ensure($reduction <= $source['balance_cents'], 'amount', 'The payment exceeds the available balance.');
            if ($purpose !== 'customer_refund' || $source['subtype'] !== 'overpayment') {
                $this->reduceObligation($company, $source['id'], $reduction);
            }
            $sourceNumber = $source['number'];
            $documents[] = [...$source, 'applied_cents' => $reduction, 'remaining_cents' => $source['balance_cents'] - $reduction];
        }
        if ($purpose === 'supplier_advance' && isset($details['purchase_order_id'])) {
            $order = collect($context['orders'])->firstWhere('id', $details['purchase_order_id']);
            self::ensure($order !== null, 'details.purchase_order_id', 'Select an order belonging to this supplier.');
            $sourceNumber = $order['number'];
        }
        if ($purpose === 'general' && ($details['account_title'] ?? null) === 'other_receivables') {
            self::ensure(collect($this->payees($company))->contains('key', $details['recoverable_from'] ?? null), 'details.recoverable_from', 'Select who will repay this amount.');
        }
        $tracksBalance = in_array($purpose, ['supplier_advance', 'employee_advance', 'employee_loan', 'deposit'], true)
            || ($purpose === 'general' && ($details['account_title'] ?? null) === 'other_receivables');

        return [$tracksBalance ? $amount : 0, $sourceNumber, $documents];
    }

    private function reduceObligation(Company $company, string $id, int $amount): void
    {
        DisbursementObligation::query()->where('company_id', $company->id)->whereKey($id)->decrement('balance_cents', $amount);
    }

    public static function ensure(bool $condition, string $field, string $message): void
    {
        if (! $condition) {
            throw ValidationException::withMessages([$field => $message]);
        }
    }
}
