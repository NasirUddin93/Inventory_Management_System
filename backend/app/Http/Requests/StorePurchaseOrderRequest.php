<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePurchaseOrderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    public function rules(): array
    {
        return [
            'supplier_id' => 'required|integer|exists:suppliers,id',
            'warehouse_id' => 'required|integer|exists:warehouses,id',
            'po_number' => 'required|string|max:50|unique:purchase_orders,po_number',
            'order_date' => 'nullable|date',
            'expected_delivery_date' => 'nullable|date|after:order_date',
            'currency' => 'required|in:BDT,USD,EUR',
            'notes' => 'nullable|string|max:500',
        ];
    }

    public function messages(): array
    {
        return [
            'supplier_id.required' => 'Supplier is required',
            'supplier_id.exists' => 'Invalid supplier selected',
            'po_number.unique' => 'PO number must be unique',
            'expected_delivery_date.after' => 'Expected delivery date must be after order date',
        ];
    }
}
