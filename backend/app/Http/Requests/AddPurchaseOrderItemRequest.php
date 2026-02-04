<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class AddPurchaseOrderItemRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    public function rules(): array
    {
        return [
            'item_id' => 'required|integer|exists:items,id',
            'quantity_ordered' => 'required|numeric|min:0.001',
            'unit_price' => 'required|numeric|min:0',
            'vat_rate' => 'required|numeric|min:0|max:100',
        ];
    }

    public function messages(): array
    {
        return [
            'item_id.required' => 'Item is required',
            'quantity_ordered.min' => 'Quantity must be greater than 0',
            'unit_price.min' => 'Unit price cannot be negative',
            'vat_rate.between' => 'VAT rate must be between 0 and 100',
        ];
    }
}
