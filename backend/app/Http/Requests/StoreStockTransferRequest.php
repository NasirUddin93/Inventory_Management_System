<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreStockTransferRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    public function rules(): array
    {
        return [
            'from_warehouse_id' => 'required|integer|exists:warehouses,id',
            'to_warehouse_id' => 'required|integer|exists:warehouses,id|different:from_warehouse_id',
            'transfer_number' => 'required|string|max:50|unique:stock_transfers,transfer_number',
            'notes' => 'nullable|string|max:500',
        ];
    }

    public function messages(): array
    {
        return [
            'from_warehouse_id.required' => 'Source warehouse is required',
            'to_warehouse_id.required' => 'Destination warehouse is required',
            'to_warehouse_id.different' => 'Source and destination warehouses must be different',
            'transfer_number.unique' => 'Transfer number must be unique',
        ];
    }
}
