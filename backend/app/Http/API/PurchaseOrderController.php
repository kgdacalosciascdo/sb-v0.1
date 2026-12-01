<?php

namespace App\Http\API;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\Company;
use App\Models\DocumentSequence;
use App\Models\PurchaseOrder;
use App\Models\Supplier;
use App\Services\PostPurchase;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class PurchaseOrderController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $orders = PurchaseOrder::query()->where('company_id', $request->attributes->get('company')->id)
            ->with('purchase:id,purchase_order_id,purchase_number')->latest()->orderBy('id')->paginate(25);

        return response()->json(['data' => $orders->items(), 'meta' => ['last_page' => $orders->lastPage()]]);
    }

    public function show(Request $request, string $order): JsonResponse
    {
        return response()->json(['data' => PurchaseOrder::query()->where('company_id', $request->attributes->get('company')->id)
            ->with('purchase:id,purchase_order_id,purchase_number')->findOrFail($order)]);
    }

    public function store(Request $request, PostPurchase $posting): JsonResponse
    {
        $company = $request->attributes->get('company');
        $key = $request->header('Idempotency-Key');
        if (! Str::isUuid($key ?? '')) {
            throw ValidationException::withMessages(['idempotency_key' => 'A UUID Idempotency-Key header is required.']);
        }
        $data = $request->validate([
            'supplier_id' => ['required', 'uuid'],
            'ordered_on' => ['required', 'date_format:Y-m-d'],
            'expected_on' => ['nullable', 'date_format:Y-m-d', 'after_or_equal:ordered_on'],
            'notes' => ['nullable', 'string', 'max:250'],
            'items' => ['required', 'array', 'list', 'min:1', 'max:100'],
            'items.*' => ['array:product_id,quantity,unit_cost,discount_percent,tax_id,intended_use'],
            'items.*.product_id' => ['required', 'uuid'],
            'items.*.quantity' => ['required', 'numeric', 'gt:0', 'max:10000', 'decimal:0,4'],
            'items.*.unit_cost' => ['required', 'numeric', 'min:0', 'max:99999999.99', 'decimal:0,2'],
            'items.*.discount_percent' => ['required', 'numeric', 'between:0,100', 'decimal:0,2'],
            'items.*.tax_id' => ['nullable', 'uuid'],
            'items.*.intended_use' => ['sometimes', Rule::in(['sale', 'production', 'service', 'administrative'])],
        ]);
        $hash = hash('sha256', json_encode($data, JSON_THROW_ON_ERROR));
        [$order, $status] = DB::transaction(function () use ($company, $data, $key, $hash, $posting): array {
            Company::query()->whereKey($company->id)->lockForUpdate()->firstOrFail();
            $previous = PurchaseOrder::query()->where('company_id', $company->id)->where('idempotency_key', $key)->first();
            if ($previous) {
                abort_unless($previous->request_hash === $hash, 409, 'This key was used for a different order.');

                return [$previous, 200];
            }
            $supplier = Supplier::query()->where('company_id', $company->id)->where('is_active', true)->find($data['supplier_id']);
            if (! $supplier) {
                throw ValidationException::withMessages(['supplier_id' => 'Select an active supplier belonging to this company.']);
            }
            $totals = $posting->totals($company, $data['items']);
            $sequence = DocumentSequence::query()->firstOrCreate(['company_id' => $company->id, 'document_type' => 'purchase_order'], ['prefix' => 'PO', 'next_number' => 1]);
            $number = $sequence->prefix.'-'.str_pad((string) $sequence->next_number, 6, '0', STR_PAD_LEFT);
            $sequence->increment('next_number');
            $order = PurchaseOrder::query()->create([
                'company_id' => $company->id, 'supplier_id' => $supplier->id, 'number' => $number,
                'ordered_on' => $data['ordered_on'], 'expected_on' => $data['expected_on'] ?? null,
                'snapshot' => ['supplier' => $supplier->only(['id', 'name', 'code', 'terms_days']), 'totals' => $totals, 'notes' => $data['notes'] ?? ''],
                'idempotency_key' => $key, 'request_hash' => $hash,
            ]);
            AuditLog::query()->create([
                'company_id' => $company->id, 'correlation_id' => $key, 'event_type' => 'purchase_order.created',
                'subject_type' => 'purchase_order', 'subject_id' => $order->id,
                'metadata' => ['number' => $number], 'occurred_at' => now(),
            ]);

            return [$order, 201];
        }, 3);

        return response()->json(['data' => $order->load('purchase:id,purchase_order_id,purchase_number')], $status);
    }
}
