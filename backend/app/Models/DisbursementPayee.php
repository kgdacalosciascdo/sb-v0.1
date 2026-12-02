<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class DisbursementPayee extends Model
{
    use HasUuids;

    protected $guarded = [];

    protected $hidden = ['company_id'];

    protected $casts = ['is_active' => 'boolean'];
}
