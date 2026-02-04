<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreStockAdjustmentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    public function rules(): array
    {
        return [
            'warehouse_id' => 'required|integer|exists:warehouses,id',
            'adjustment_number' => 'required|string|max:50|unique:stock_adjustments,adjustment_number',
            'reason' => 'required|string|in:damaged,expired,lost,inventory_count,other',
            'adjusted_by' => 'nullable|string|max:100',
            'notes' => 'nullable|string|max:500',
        ];
    }

    public function messages(): array
    {
        return [
            'warehouse_id.required' => 'Warehouse is required',
            'adjustment_number.unique' => 'Adjustment number must be unique',
            'reason.required' => 'Reason for adjustment is required',
        ];
    }
}
