<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreDeliveryNoteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    public function rules(): array
    {
        return [
            'so_id' => 'required|integer|exists:sales_orders,id',
            'dn_number' => 'required|string|max:50|unique:delivery_notes,dn_number',
            'delivered_by' => 'nullable|string|max:100',
            'notes' => 'nullable|string|max:500',
        ];
    }

    public function messages(): array
    {
        return [
            'so_id.required' => 'Sales Order is required',
            'so_id.exists' => 'Invalid Sales Order selected',
            'dn_number.unique' => 'DN number must be unique',
        ];
    }
}
