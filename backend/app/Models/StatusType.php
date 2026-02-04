<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class StatusType extends Model
{
    public $timestamps = false;
    
    protected $fillable = ['module', 'status_code', 'display_name'];

    public function scopeForModule($query, $module)
    {
        return $query->where('module', $module);
    }

    public function scopeByCode($query, $code)
    {
        return $query->where('status_code', $code);
    }
}
