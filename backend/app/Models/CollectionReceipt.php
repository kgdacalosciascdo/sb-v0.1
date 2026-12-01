<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CollectionReceipt extends Model
{
    use HasUuids;

    protected $guarded = [];

    public function refunds(): HasMany
    {
        return $this->hasMany(Disbursement::class, 'refund_receipt_id')->where('status', 'posted');
    }

    protected function casts(): array
    {
        return ['snapshot' => 'array', 'receipt_date' => 'immutable_date', 'amount_cents' => 'integer', 'applied_cents' => 'integer', 'unapplied_cents' => 'integer'];
    }
}
