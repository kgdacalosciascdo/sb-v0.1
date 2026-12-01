<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Disbursement extends Model
{
    use HasUuids;

    protected $guarded = [];

    protected $hidden = ['company_id', 'submission_key', 'request_hash', 'cash_out_cents'];

    protected $casts = ['snapshot' => 'array', 'amount_cents' => 'integer', 'open_cents' => 'integer'];
}
