<?php

namespace App\Http\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\SaveDisbursementRequest;
use App\Models\Company;
use App\Models\DisbursementObligation;
use App\Models\DisbursementPayee;
use App\Services\PostDisbursement;
use App\Support\Money;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Symfony\Component\HttpFoundation\HeaderUtils;
use Symfony\Component\HttpFoundation\Response;

class DisbursementController extends Controller
{
    public function __construct(private PostDisbursement $service) {}

    public function bootstrap(Request $request): JsonResponse
    {
        return response()->json(['data' => $this->service->bootstrap($this->company($request))]);
    }

    public function context(Request $request): JsonResponse
    {
        $data = $request->validate([
            'purpose' => ['required', Rule::in(array_keys(PostDisbursement::PAYEE_KINDS))],
            'payee' => ['required', 'string', 'max:100'],
            'date' => ['required', 'date_format:Y-m-d'],
        ]);

        return response()->json(['data' => $this->service->context($this->company($request), $data['purpose'], $data['payee'], $data['date'])]);
    }

    public function overview(Request $request): JsonResponse
    {
        $company = $this->company($request);
        $today = now($company->timezone)->startOfDay();
        $start = $today->copy()->startOfMonth()->toDateString();
        $end = $today->toDateString();
        $posted = $this->service->records($company)->where('status', 'posted');
        $monthly = (clone $posted)->whereBetween('payment_date', [$start, $end]);
        $supplier = (int) DB::table('supplier_payments')->where('company_id', $company->id)
            ->whereDate('payment_date', '>=', $start)->whereDate('payment_date', '<=', $end)->sum('amount_cents');
        $supplier += (int) (clone $monthly)->where('purpose', 'supplier')->sum('cash_out_cents');
        $expense = (int) (clone $monthly)->where('purpose', 'expense')->sum('amount_cents');
        $other = (int) (clone $monthly)->whereNotIn('purpose', ['supplier', 'expense'])->sum('amount_cents');
        $attention = [
            'suppliers_due' => $this->total(DB::table('payable_open_items')->where('company_id', $company->id)
                ->whereDate('due_date', '<=', $end)->where('outstanding_cents', '>', 0), 'outstanding_cents'),
            'expenses_due' => $this->total(DisbursementObligation::query()->where('company_id', $company->id)->where('purpose', 'expense')
                ->whereDate('due_date', '<=', $end)->where('balance_cents', '>', 0), 'balance_cents'),
            'unallocated' => $this->total((clone $posted)->where('purpose', 'supplier')->where('open_cents', '>', 0), 'open_cents'),
        ];

        return response()->json(['data' => [
            'monthly' => ['total' => $supplier + $expense + $other, 'supplier' => $supplier, 'expense' => $expense, 'other' => $other],
            'attention' => $attention,
            'recent' => $posted->latest('updated_at')->orderBy('id')->limit(5)->get(),
        ]]);
    }

    private function total($query, string $column): array
    {
        return ['count' => (clone $query)->count(), 'amount_cents' => (int) $query->sum($column)];
    }

    public function index(Request $request): JsonResponse
    {
        $data = $request->validate([
            'payee' => ['nullable', 'string', 'max:100'],
            'purpose' => ['nullable', Rule::in(array_keys(PostDisbursement::PAYEE_KINDS))],
            'method' => ['nullable', Rule::in(['Check'])],
        ]);
        $query = $this->service->records($this->company($request));
        foreach (['payee' => 'payee_key', 'purpose' => 'purpose', 'method' => 'snapshot->method'] as $key => $column) {
            if (isset($data[$key])) {
                $query->where($column, $data[$key]);
            }
        }
        if (isset($data['method'])) {
            $query->where('status', 'posted');
        }
        $records = $query->latest('updated_at')->orderBy('id')->paginate(25);

        return response()->json(['data' => $records->items(), 'meta' => ['last_page' => $records->lastPage()]]);
    }

    public function show(Request $request, string $record): JsonResponse
    {
        return response()->json(['data' => $this->service->records($this->company($request))->findOrFail($record)]);
    }

    public function store(SaveDisbursementRequest $request): JsonResponse
    {
        $key = $request->header('Idempotency-Key', '');
        PostDisbursement::ensure(Str::isUuid($key), 'idempotency_key', 'A UUID Idempotency-Key header is required.');
        $data = $request->validated();
        $attachment = Arr::pull($data, 'attachment');
        if ($attachment) {
            $bytes = base64_decode($attachment['content'], true);
            PostDisbursement::ensure(
                $bytes !== false && strlen($bytes) > 0 && strlen($bytes) <= 10 * 1024 * 1024
                    && (new \finfo(FILEINFO_MIME_TYPE))->buffer($bytes) === $attachment['mime'],
                'attachment',
                'Attach a valid PDF, PNG, or JPEG up to 10 MB.',
            );
        }

        [$record, $replay] = $this->service->save($this->company($request), $data, $key, $attachment);

        return response()->json(['data' => $record], $replay ? 200 : 201);
    }

    public function attachment(Request $request, string $record): Response
    {
        $disbursement = $this->service->records($this->company($request))->findOrFail($record);
        $file = DB::table('disbursement_attachments')->where('disbursement_id', $disbursement->id)->first();
        abort_unless($file, 404);

        return response(base64_decode($file->content, true), 200, [
            'Content-Type' => $file->mime,
            'Content-Disposition' => HeaderUtils::makeDisposition('attachment', $file->name, 'payment-proof'),
            'X-Content-Type-Options' => 'nosniff',
            'Cache-Control' => 'private, no-store',
        ]);
    }

    public function createPayee(Request $request): JsonResponse
    {
        $company = $this->company($request);
        $data = $request->validate([
            'name' => ['required', 'string', 'max:160'],
            'code' => ['required', 'string', 'max:40', Rule::unique('disbursement_payees')->where('company_id', $company->id)],
            'kind' => ['required', Rule::in(['owner', 'employee', 'external', 'lender', 'agency'])],
        ]);
        $payee = DisbursementPayee::query()->create(['company_id' => $company->id, ...$data]);

        return response()->json(['data' => $payee], 201);
    }

    public function employees(Request $request): JsonResponse
    {
        return response()->json(['data' => $this->employeeQuery($this->company($request))->orderBy('name')->orderBy('code')->get()]);
    }

    public function createEmployee(Request $request): JsonResponse
    {
        $company = $this->company($request);
        $employee = DB::transaction(function () use ($company, $request): DisbursementPayee {
            Company::query()->whereKey($company->id)->lockForUpdate()->firstOrFail();
            $data = $request->validate([
                'name' => ['required', 'string', 'max:160'],
                'code' => ['required', 'string', 'max:40', Rule::unique('disbursement_payees')->where('company_id', $company->id)],
            ]);

            return DisbursementPayee::query()->create([
                ...$data, 'company_id' => $company->id, 'kind' => 'employee', 'is_active' => true,
            ]);
        });

        return response()->json(['data' => $employee], 201);
    }

    public function updateEmployee(Request $request, string $employee): JsonResponse
    {
        $company = $this->company($request);
        $record = DB::transaction(function () use ($company, $request, $employee): DisbursementPayee {
            Company::query()->whereKey($company->id)->lockForUpdate()->firstOrFail();
            $record = $this->employeeQuery($company)->findOrFail($employee);
            $data = $request->validate([
                'name' => ['sometimes', 'required', 'string', 'max:160'],
                'code' => ['sometimes', 'required', 'string', 'max:40', Rule::unique('disbursement_payees')->where('company_id', $company->id)->ignore($record)],
                'is_active' => ['sometimes', 'required', 'boolean'],
            ]);
            $record->update($data);

            return $record;
        });

        return response()->json(['data' => $record]);
    }

    private function employeeQuery(Company $company): \Illuminate\Database\Eloquent\Builder
    {
        return DisbursementPayee::query()->where('company_id', $company->id)->where('kind', 'employee');
    }

    public function createObligation(Request $request): JsonResponse
    {
        $company = $this->company($request);
        $purpose = $request->input('purpose');
        $money = ['numeric', 'min:0', 'max:99999999.99', 'decimal:0,2'];
        $data = $request->validate([
            'purpose' => ['required', Rule::in(PostDisbursement::SOURCE_PURPOSES)],
            'payee_key' => ['required', 'string', 'max:100'],
            'number' => ['required', 'string', 'max:80', Rule::unique('disbursement_obligations')->where('company_id', $company->id)->where('purpose', is_string($purpose) ? $purpose : '')],
            'description' => ['required', 'string', 'max:250'],
            'document_date' => ['required', 'date_format:Y-m-d'],
            'due_date' => ['nullable', 'date_format:Y-m-d', 'after_or_equal:document_date'],
            'amount' => ['required', ...$money, 'gt:0'],
            'statement_amount' => ['nullable', ...$money],
            'account_reference' => [$purpose === 'card_payment' ? 'required' : 'nullable', 'string', 'max:80'],
            'employee_amount' => [$purpose === 'contribution' ? 'required' : 'nullable', ...$money],
            'period' => [in_array($purpose, ['tax', 'contribution', 'card_payment'], true) ? 'required' : 'nullable', 'date_format:Y-m'],
            'subtype' => [in_array($purpose, ['tax', 'contribution', 'customer_refund'], true) ? 'required' : 'nullable', Rule::in(match ($purpose) {
                'tax' => PostDisbursement::TAX_TYPES,
                'contribution' => PostDisbursement::CONTRIBUTION_TYPES,
                'customer_refund' => ['advance', 'credit_note', 'deposit'],
                default => [],
            })],
        ]);
        $payee = collect($this->service->payees($company))->firstWhere('key', $data['payee_key']);
        PostDisbursement::ensure($payee && in_array($payee['kind'], PostDisbursement::PAYEE_KINDS[$data['purpose']], true), 'payee_key', 'Select an eligible payee.');
        $amount = Money::cents($data['amount']);
        $employee = Money::cents($data['employee_amount'] ?? '0');
        PostDisbursement::ensure($employee <= $amount, 'employee_amount', 'Employee contributions cannot exceed the total.');
        $record = DisbursementObligation::query()->create([
            ...Arr::except($data, ['amount', 'statement_amount', 'employee_amount', 'account_reference']),
            'company_id' => $company->id, 'original_cents' => $amount, 'balance_cents' => $amount,
            'details' => match ($purpose) {
                'contribution' => ['employee_cents' => $employee, 'employer_cents' => $amount - $employee],
                'card_payment' => [
                    'statement_cents' => Money::cents($data['statement_amount'] ?? $data['amount']),
                    'account_reference' => $data['account_reference'],
                ],
                default => null,
            },
        ]);

        return response()->json(['data' => $record], 201);
    }

    private function company(Request $request): Company
    {
        return $request->attributes->get('company');
    }
}
