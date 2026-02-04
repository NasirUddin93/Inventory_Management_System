<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Batch extends Model
{
    protected $fillable = [
        'company_id', 'item_id', 'batch_number', 'mfg_date', 'exp_date',
        'supplier_id', 'po_id', 'received_date', 'is_active'
    ];

    protected $casts = [
        'mfg_date' => 'date',
        'exp_date' => 'date',
        'received_date' => 'date',
        'is_active' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    public function item(): BelongsTo
    {
        return $this->belongsTo(Item::class);
    }

    public function supplier(): BelongsTo
    {
        return $this->belongsTo(Supplier::class);
    }

    public function purchaseOrder(): BelongsTo
    {
        return $this->belongsTo(PurchaseOrder::class, 'po_id');
    }

    public function stockTransactions(): HasMany
    {
        return $this->hasMany(StockTransaction::class);
    }

    public function stockBalance(): HasMany
    {
        return $this->hasMany(StockBalance::class);
    }

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeExpiring($query, $days = 30)
    {
        return $query->whereNotNull('exp_date')
            ->whereDate('exp_date', '<=', now()->addDays($days))
            ->where('exp_date', '>=', now());
    }

    public function scopeExpired($query)
    {
        return $query->whereNotNull('exp_date')
            ->whereDate('exp_date', '<', now());
    }
}
