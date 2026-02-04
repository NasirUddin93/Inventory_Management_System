<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreGoodsReceiveNoteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    public function rules(): array
    {
        return [
            'po_id' => 'required|integer|exists:purchase_orders,id',
            'grn_number' => 'required|string|max:50|unique:goods_receive_notes,grn_number',
            'received_by' => 'required|string|max:100',
            'received_at' => 'nullable|datetime',
            'notes' => 'nullable|string|max:500',
        ];
    }

    public function messages(): array
    {
        return [
            'po_id.required' => 'Purchase Order is required',
            'po_id.exists' => 'Invalid Purchase Order selected',
            'grn_number.unique' => 'GRN number must be unique',
            'received_by.required' => 'Receiver name is required',
        ];
    }
}
