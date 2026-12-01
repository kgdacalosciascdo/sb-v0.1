<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasOne;

class PurchaseOrder extends Model
{
    use HasUuids;

    protected $guarded = [];

    protected $hidden = ['company_id', 'idempotency_key', 'request_hash'];

    protected function casts(): array
    {
        return ['snapshot' => 'array'];
    }

    public function purchase(): HasOne
    {
        return $this->hasOne(Purchase::class);
    }
}
