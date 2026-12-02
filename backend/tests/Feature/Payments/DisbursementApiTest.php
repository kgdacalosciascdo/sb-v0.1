<?php

namespace Tests\Feature\Payments;

use App\Models\CashAccount;
use App\Models\Company;
use App\Models\Customer;
use App\Models\DisbursementPayee;
use App\Models\ProductService;
use App\Models\Supplier;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;
use Tests\TestCase;

class DisbursementApiTest extends TestCase
{
    use RefreshDatabase;

    private const URL = '/api/v1/demo/disbursements';

    private Company $company;

    private CashAccount $account;

    protected function setUp(): void
    {
        parent::setUp();
        $this->travelTo(now('Asia/Manila')->setDate(2026, 12, 1)->setTime(12, 0));
        $this->company = Company::create(['code' => 'PAY', 'name' => 'Payments', 'is_active' => true, 'timezone' => 'Asia/Manila', 'currency_code' => 'PHP']);
        $this->account = CashAccount::create(['company_id' => $this->company->id, 'code' => 'VAULT', 'name' => 'Cash in Vault', 'payment_methods' => ['Cash', 'Bank Transfer']]);
        config(['simplebiz.demo_sales_enabled' => true, 'simplebiz.demo_company_id' => $this->company->id]);
    }

    private function payload(string $purpose, string $payee): array
    {
        return [
            'status' => 'posted', 'purpose' => $purpose, 'payee_key' => $payee,
            'payment_date' => '2026-12-01', 'method' => 'Cash', 'cash_account_id' => $this->account->id,
            'amount' => '50.00', 'details' => ['description' => 'Test payment'],
        ];
    }

    private function save(array $payload, ?string $key = null)
    {
        return $this->postJson(self::URL, $payload, ['Idempotency-Key' => $key ?? (string) Str::uuid()]);
    }

    private function payee(string $kind, string $code): string
    {
        return 'payee:'.DisbursementPayee::create(['company_id' => $this->company->id, 'code' => $code, 'name' => $code, 'kind' => $kind])->id;
    }

    public function test_demo_reference_records_and_new_items_are_available_to_the_modules(): void
    {
        $this->artisan('simplebiz:seed-purchases')->assertSuccessful();
        $this->artisan('simplebiz:seed-purchases')->assertSuccessful();
        $this->assertDatabaseHas('products_services', ['company_id' => $this->company->id, 'code' => 'TONER-001']);
        $this->assertDatabaseHas('suppliers', ['company_id' => $this->company->id, 'code' => 'ABC-TRADING']);
        $this->assertDatabaseHas('customers', ['company_id' => $this->company->id, 'code' => 'DEMO-CUSTOMER']);
        $this->getJson(self::URL.'/bootstrap')->assertOk()
            ->assertJsonFragment(['code' => 'DEMO-EMPLOYEE', 'kind' => 'employee']);

        $catalog = '/api/v1/demo/purchases';
        $product = ['code' => 'TONER-002', 'name' => 'Color Toner', 'unit_name' => 'piece',
            'default_unit_price' => '1500.00', 'default_purchase_cost' => '1000.00'];
        $this->postJson($catalog.'/products', $product)->assertCreated()
            ->assertJsonPath('data.track_inventory', true);
        $this->postJson($catalog.'/products', $product)->assertUnprocessable()->assertJsonValidationErrors('code');
        $this->getJson($catalog.'/bootstrap')->assertOk()
            ->assertJsonFragment(['code' => 'TONER-002', 'cost' => '1000.00', 'price' => '1500.00']);
    }

    public function test_employee_registry_preserves_history_when_an_employee_is_deactivated(): void
    {
        $registry = self::URL.'/employees';
        $employee = $this->postJson($registry, ['name' => 'Sample Staff', 'code' => 'EMP-CRUD'])
            ->assertCreated()->assertJsonPath('data.is_active', true)->json('data.id');
        $this->getJson($registry)->assertOk()->assertJsonPath('data.0.id', $employee);
        $this->patchJson($registry.'/'.$employee, ['name' => 'Updated Staff', 'code' => 'EMP-CRUD'])
            ->assertOk()->assertJsonPath('data.name', 'Updated Staff');
        $key = 'payee:'.$employee;
        $payment = $this->save($this->payload('employee_benefit', $key))->assertCreated()->json('data.id');

        $this->patchJson($registry.'/'.$employee, ['is_active' => false])
            ->assertOk()->assertJsonPath('data.is_active', false);
        $this->getJson(self::URL.'/bootstrap')->assertOk()->assertJsonMissing(['key' => $key]);
        $this->save($this->payload('employee_benefit', $key))->assertUnprocessable();
        $this->getJson(self::URL.'/'.$payment)->assertOk()->assertJsonPath('data.payee_key', $key);
        $this->patchJson($registry.'/'.$employee, ['is_active' => true])->assertOk();
        $this->getJson(self::URL.'/bootstrap')->assertOk()->assertJsonFragment(['key' => $key]);
    }

    public function test_employee_benefit_posts_as_a_payment_without_an_employee_balance(): void
    {
        $employee = $this->payee('employee', 'EMP-BENEFIT');
        $payload = $this->payload('employee_benefit', $employee);
        $payload['details']['description'] = 'Wellness allowance';
        $this->save($payload)->assertCreated()
            ->assertJsonPath('data.amount_cents', 5000)
            ->assertJsonPath('data.open_cents', 0);
        $this->getJson(self::URL.'?purpose=employee_benefit')
            ->assertOk()->assertJsonPath('data.0.payee_key', $employee);
        $this->getJson(self::URL.'/overview')->assertJsonPath('data.monthly.other', 5000);
        $this->getJson('/api/v1/demo/purchases/cash')->assertJsonPath('data.accounts.0.paid_cents', 5000);
        $this->save($this->payload('employee_benefit', $this->payee('owner', 'BENEFIT-OWNER')))
            ->assertUnprocessable()->assertJsonValidationErrors('payee_key');
    }

    public function test_supplier_allocation_updates_purchases_and_counts_cash_once(): void
    {
        $supplier = Supplier::create(['company_id' => $this->company->id, 'code' => 'SUP', 'name' => 'Supplier', 'terms_days' => 30]);
        $product = ProductService::create([
            'company_id' => $this->company->id, 'code' => 'P1', 'name' => 'Paper', 'type' => 'product',
            'unit_name' => 'ream', 'default_unit_price' => '100', 'default_purchase_cost' => '100', 'track_inventory' => true,
        ]);
        $purchases = [];
        foreach (['INV-1', 'INV-2'] as $number) {
            $purchases[] = $this->postJson('/api/v1/demo/purchases', [
                'supplier_id' => $supplier->id, 'purchase_date' => '2026-11-28', 'invoice_number' => $number,
                'items' => [['product_id' => $product->id, 'quantity' => '1', 'unit_cost' => '100', 'discount_percent' => '0']],
                'payment_mode' => 'later', 'amount_paid' => '0', 'due_date' => '2026-12-02', 'attachments' => [],
            ], ['Idempotency-Key' => (string) Str::uuid()])->assertCreated()->json('data.id');
        }
        $query = http_build_query(['purpose' => 'supplier', 'payee' => 'supplier:'.$supplier->id, 'date' => '2026-12-01']);
        $this->getJson(self::URL.'/context?'.$query)->assertOk()->assertJsonCount(2, 'data.documents');
        $data = $this->payload('supplier', 'supplier:'.$supplier->id);
        $data['amount'] = '150';
        $data['allocations'] = [['id' => $purchases[0], 'amount' => '100'], ['id' => $purchases[1], 'amount' => '25']];
        $key = (string) Str::uuid();
        $id = $this->save($data, $key)->assertCreated()->assertJsonPath('data.number', 'DIS-000001')
            ->assertJsonPath('data.open_cents', 2500)->json('data.id');
        $this->save($data, $key)->assertOk()->assertJsonPath('data.id', $id);
        $this->getJson('/api/v1/demo/purchases/'.$purchases[0])->assertJsonPath('data.due_cents', 0);
        $this->getJson('/api/v1/demo/purchases/'.$purchases[1])->assertJsonPath('data.due_cents', 7500);
        $this->getJson('/api/v1/demo/purchases/cash')->assertJsonPath('data.accounts.0.paid_cents', 15000);
        $this->getJson(self::URL.'/overview')->assertJsonPath('data.monthly.supplier', 15000);
        $this->assertDatabaseCount('supplier_payments', 2);
        $data['allocations'] = [['id' => $purchases[1], 'amount' => '5'], ['id' => $purchases[0], 'amount' => '1']];
        $this->save($data)->assertUnprocessable();
        $this->assertDatabaseCount('supplier_payments', 2);
        $this->assertDatabaseHas('payable_open_items', ['purchase_id' => $purchases[1], 'outstanding_cents' => 7500]);
    }

    public function test_draft_keeps_proof_and_posts_once_without_affecting_cash_before_posting(): void
    {
        $employee = $this->payee('employee', 'EMP-1');
        $data = $this->payload('employee_loan', $employee);
        $data['details'] += ['expected_date' => '2026-12-08', 'repayment_method' => 'payroll'];
        $proof = ['name' => 'proof.pdf', 'mime' => 'application/pdf', 'content' => base64_encode("%PDF-1.4\n%%EOF\n")];
        $id = $this->save([...$data, 'status' => 'draft', 'attachment' => $proof])
            ->assertCreated()->assertJsonPath('data.number', null)->assertJsonMissingPath('data.snapshot.attachment.content')->json('data.id');
        $this->getJson('/api/v1/demo/purchases/cash')->assertJsonPath('data.accounts.0.paid_cents', 0);
        $this->save([...$data, 'draft_id' => $id])->assertCreated()->assertJsonPath('data.id', $id)->assertJsonPath('data.open_cents', 5000);
        $this->get(self::URL.'/'.$id.'/attachment')->assertOk()->assertHeader('Content-Type', 'application/pdf');
        $this->getJson(self::URL.'/context?'.http_build_query(['purpose' => 'employee_loan', 'payee' => $employee, 'date' => '2026-12-01']))
            ->assertJsonPath('data.balance_cents', 5000);
        $this->save([...$data, 'draft_id' => $id])->assertNotFound();
    }

    public function test_loan_principal_is_the_only_part_that_reduces_the_obligation(): void
    {
        $lender = $this->payee('lender', 'LENDER');
        $id = $this->postJson(self::URL.'/obligations', [
            'purpose' => 'loan_repayment', 'payee_key' => $lender, 'number' => 'LOAN-1', 'description' => 'Business loan',
            'document_date' => '2026-11-01', 'amount' => '1000',
        ])->assertCreated()->json('data.id');
        $data = $this->payload('loan_repayment', $lender);
        $data['details'] += ['source_id' => $id, 'principal' => '90', 'interest' => '10', 'fees' => '2.50'];
        $this->save($data)->assertCreated()->assertJsonPath('data.amount_cents', 10250);
        $this->assertDatabaseHas('disbursement_obligations', ['id' => $id, 'balance_cents' => 91000]);
        $this->save([...$data, 'payee_key' => $this->payee('lender', 'OTHER')])->assertUnprocessable();
    }

    public function test_customer_overpayment_can_only_be_refunded_up_to_current_available_credit(): void
    {
        $customer = Customer::create([
            'company_id' => $this->company->id, 'code' => 'CUS-1', 'name' => 'Customer',
            'credit_status' => 'eligible', 'credit_limit_amount' => '0', 'is_active' => true,
        ]);
        $payee = 'master:'.$customer->id;
        $receipt = $this->postJson('/api/v1/demo/collections/receipts', [
            'customer_key' => $payee, 'receipt_date' => '2026-11-30', 'amount' => '75',
            'tenders' => [['method' => 'Cash', 'account_id' => $this->account->id, 'amount' => '75']],
            'applications' => [], 'attachments' => [],
        ], ['Idempotency-Key' => (string) Str::uuid()])->assertCreated()->json('data.id');
        $data = $this->payload('customer_refund', $payee);
        $data['details'] += ['source_id' => $receipt, 'subtype' => 'overpayment'];
        $this->save($data)->assertCreated()->assertJsonPath('data.amount_cents', 5000);
        $this->getJson('/api/v1/demo/collections/receipts/'.$receipt)
            ->assertJsonPath('data.unapplied_cents', 7500)->assertJsonPath('data.refundable_cents', 2500);
        $this->save($data)->assertUnprocessable();
        $data['amount'] = '25';
        $this->save($data)->assertCreated();
        $this->getJson(self::URL.'/context?'.http_build_query(['purpose' => 'customer_refund', 'payee' => $payee, 'date' => '2026-12-01']))
            ->assertJsonCount(0, 'data.documents');
    }

    public function test_expenses_and_remittances_update_the_selected_obligation(): void
    {
        $external = $this->payee('external', 'UTILITY');
        $agency = $this->payee('agency', 'GOV');
        $lender = $this->payee('lender', 'BANK');
        $sources = [
            ['purpose' => 'expense', 'payee_key' => $external],
            ['purpose' => 'tax', 'payee_key' => $agency, 'subtype' => 'compensation', 'period' => '2026-11'],
            ['purpose' => 'contribution', 'payee_key' => $agency, 'subtype' => 'sss', 'period' => '2026-11', 'employee_amount' => '40'],
            ['purpose' => 'card_payment', 'payee_key' => $lender, 'period' => '2026-11', 'account_reference' => 'Business Card 1234', 'statement_amount' => '80'],
        ];
        foreach ($sources as $index => $source) {
            $id = $this->postJson(self::URL.'/obligations', [
                ...$source, 'number' => 'SOURCE-'.$index, 'description' => 'Existing obligation',
                'document_date' => '2026-11-30', 'amount' => '100',
            ])->assertCreated()->json('data.id');
            $data = $this->payload($source['purpose'], $source['payee_key']);
            if ($source['purpose'] === 'expense') {
                $data['allocations'] = [['id' => $id, 'amount' => '50']];
                $this->save([...$data, 'amount' => '60'])->assertUnprocessable();
            } else {
                $data['details'] += ['source_id' => $id, 'subtype' => $source['subtype'] ?? null, 'period' => $source['period']];
            }
            $this->save($data)->assertCreated();
            $this->assertDatabaseHas('disbursement_obligations', ['id' => $id, 'balance_cents' => 5000]);
        }
        $this->getJson(self::URL.'/overview')->assertJsonPath('data.monthly.total', 20000)
            ->assertJsonPath('data.monthly.expense', 5000);
    }
}
