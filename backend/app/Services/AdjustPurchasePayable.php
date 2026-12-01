<?php

namespace App\Services;

use App\Models\AuditLog;
use App\Models\Company;
use App\Models\PayableOpenItem;
use App\Models\Purchase;
use App\Models\PurchasePostdatedCheck;
use App\Support\Money;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class AdjustPurchasePayable
{
    public function handle(Company $company, Purchase $purchase, array $data, string $key): Purchase
    {
        $hash = hash('sha256', json_encode($data, JSON_THROW_ON_ERROR));

        return DB::transaction(function () use ($company, $purchase, $data, $key, $hash): Purchase {
            Company::query()->whereKey($company->id)->lockForUpdate()->firstOrFail();
            $purchase->refresh();
            $records = DB::table('purchase_adjustments')->where('company_id', $company->id);
            $previous = (clone $records)->where('idempotency_key', $key)->first();
            if ($previous) {
                abort_unless($previous->purchase_id === $purchase->id && $previous->request_hash === $hash, 409, 'This key was used for a different adjustment.');

                return $purchase;
            }
            $reference = mb_strtoupper(trim($data['reference']));
            if ($data['adjusted_on'] < $purchase->purchase_date->toDateString()) {
                throw ValidationException::withMessages(['adjusted_on' => 'The adjustment date cannot precede the purchase.']);
            }
            if ($records->where('purchase_id', $purchase->id)->where('reference_key', $reference)->exists()) {
                throw ValidationException::withMessages(['reference' => 'This adjustment reference already exists on this purchase.']);
            }
            $payable = PayableOpenItem::query()->where('purchase_id', $purchase->id)->lockForUpdate()->firstOrFail();
            $amount = Money::cents($data['amount']);
            $signed = $data['kind'] === 'credit' ? -$amount : $amount;
            $outstanding = $payable->outstanding_cents + $signed;
            if ($outstanding < 0 || $purchase->total_cents + $purchase->adjustment_cents + $signed > 9999999999) {
                throw ValidationException::withMessages(['amount' => 'The adjustment would exceed the available credit or purchase limit.']);
            }
            $pendingCheck = PurchasePostdatedCheck::query()->where('purchase_id', $purchase->id)->where('status', 'pending')->value('amount_cents');
            if ($signed < 0 && $outstanding < (int) $pendingCheck) {
                throw ValidationException::withMessages(['amount' => 'The remaining balance must cover the pending post-dated check.']);
            }
            $id = (string) Str::uuid();
            DB::table('purchase_adjustments')->insert([
                'id' => $id, 'company_id' => $company->id, 'purchase_id' => $purchase->id,
                'kind' => $data['kind'], 'reference' => $data['reference'], 'reference_key' => $reference,
                'reason' => $data['reason'], 'adjusted_on' => $data['adjusted_on'], 'amount_cents' => $amount,
                'idempotency_key' => $key, 'request_hash' => $hash, 'created_at' => now(), 'updated_at' => now(),
            ]);
            $payable->update(['outstanding_cents' => $outstanding, 'status' => $outstanding === 0 ? 'settled' : ($purchase->paid_cents ? 'partial' : 'open')]);
            $purchase->update([
                'adjustment_cents' => $purchase->adjustment_cents + $signed,
                'due_cents' => $outstanding,
                'due_date' => $outstanding > 0 ? $payable->due_date : $purchase->due_date,
            ]);
            AuditLog::query()->create([
                'company_id' => $company->id, 'correlation_id' => $key, 'event_type' => 'purchase.adjusted',
                'subject_type' => 'purchase', 'subject_id' => $purchase->id,
                'metadata' => ['adjustment_id' => $id, 'amount_cents' => $signed], 'occurred_at' => now(),
            ]);

            return $purchase;
        }, 3);
    }
}
