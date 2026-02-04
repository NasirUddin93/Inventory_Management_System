<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreSalesOrderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    public function rules(): array
    {
        return [
            'customer_id' => 'required|integer|exists:customers,id',
            'warehouse_id' => 'required|integer|exists:warehouses,id',
            'order_number' => 'required|string|max:50|unique:sales_orders,order_number',
            'order_date' => 'nullable|date',
            'delivery_date' => 'nullable|date|after:order_date',
            'currency' => 'required|in:BDT,USD,EUR',
            'notes' => 'nullable|string|max:500',
        ];
    }

    public function messages(): array
    {
        return [
            'customer_id.required' => 'Customer is required',
            'customer_id.exists' => 'Invalid customer selected',
            'order_number.unique' => 'Order number must be unique',
            'delivery_date.after' => 'Delivery date must be after order date',
        ];
    }
}
