<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class DisbursementObligation extends Model
{
    use HasUuids;

    protected $guarded = [];

    protected $hidden = ['company_id'];

    protected $casts = ['details' => 'array', 'original_cents' => 'integer', 'balance_cents' => 'integer'];
}
