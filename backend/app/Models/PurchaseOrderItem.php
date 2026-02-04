<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PurchaseOrderItem extends Model
{
    protected $fillable = [
        'po_id', 'item_id', 'batch_number', 'mfg_date', 'exp_date',
        'quantity_ordered', 'unit_price', 'vat_rate_id', 'vat_rate_snapshot',
        'vat_amount', 'line_total', 'quantity_received', 'notes'
    ];

    protected $casts = [
        'mfg_date' => 'date',
        'exp_date' => 'date',
        'quantity_ordered' => 'decimal:3',
        'unit_price' => 'decimal:2',
        'vat_rate_snapshot' => 'decimal:2',
        'vat_amount' => 'decimal:2',
        'line_total' => 'decimal:2',
        'quantity_received' => 'decimal:3',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function purchaseOrder(): BelongsTo
    {
        return $this->belongsTo(PurchaseOrder::class, 'po_id');
    }

    public function item(): BelongsTo
    {
        return $this->belongsTo(Item::class);
    }

    public function vatRate(): BelongsTo
    {
        return $this->belongsTo(VatRate::class);
    }
}
