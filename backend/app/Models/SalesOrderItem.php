<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SalesOrderItem extends Model
{
    protected $table = 'sales_order_items';

    protected $fillable = [
        'so_id', 'item_id', 'quantity_ordered', 'unit_price',
        'vat_rate_id', 'vat_rate_snapshot', 'vat_amount', 'line_total'
    ];

    protected $casts = [
        'quantity_ordered' => 'decimal:3',
        'unit_price' => 'decimal:2',
        'vat_rate_snapshot' => 'decimal:2',
        'vat_amount' => 'decimal:2',
        'line_total' => 'decimal:2',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function salesOrder(): BelongsTo
    {
        return $this->belongsTo(SalesOrder::class, 'so_id');
    }

    public function item(): BelongsTo
    {
        return $this->belongsTo(Item::class);
    }
}
