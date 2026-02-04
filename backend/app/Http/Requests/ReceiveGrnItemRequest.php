<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ReceiveGrnItemRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    public function rules(): array
    {
        return [
            'po_item_id' => 'required|integer|exists:purchase_order_items,id',
            'item_id' => 'required|integer|exists:items,id',
            'batch_id' => 'required|integer|exists:batches,id',
            'quantity_received' => 'required|numeric|min:0.001',
            'unit_cost' => 'required|numeric|min:0',
            'notes' => 'nullable|string|max:500',
        ];
    }

    public function messages(): array
    {
        return [
            'quantity_received.min' => 'Quantity must be greater than 0',
            'unit_cost.min' => 'Cost cannot be negative',
        ];
    }
}
