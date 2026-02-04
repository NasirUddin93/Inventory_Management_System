<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class SalesOrder extends Model
{
    protected $table = 'sales_orders';

    protected $fillable = [
        'company_id', 'so_number', 'customer_id', 'customer_name',
        'warehouse_id', 'warehouse_code_snapshot', 'warehouse_name_snapshot',
        'so_date', 'status', 'previous_status', 'currency_code',
        'notes', 'created_by'
    ];

    protected $casts = [
        'so_date' => 'date',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    protected static function boot()
    {
        parent::boot();
        static::creating(function ($model) {
            $model->status = 'draft';
        });
    }

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }

    public function warehouse(): BelongsTo
    {
        return $this->belongsTo(Warehouse::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(SalesOrderItem::class, 'so_id');
    }

    public function deliveryNotes(): HasMany
    {
        return $this->hasMany(DeliveryNote::class, 'so_id');
    }

    public function invoices(): HasMany
    {
        return $this->hasMany(SalesInvoice::class, 'so_id');
    }

    public function scopeForCompany($query, $company_id)
    {
        return $query->where('company_id', $company_id);
    }

    public function scopeByStatus($query, $status)
    {
        return $query->where('status', $status);
    }
}
