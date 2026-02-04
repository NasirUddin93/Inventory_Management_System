<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Traits\HandlesCompanyScope;
use App\Models\Item;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ItemController extends Controller
{
    use HandlesCompanyScope;

    public function index(): JsonResponse
    {
        $items = Item::forCompany($this->getCompanyId())
            ->with(['category', 'uom'])
            ->get();
        return response()->json(['success' => true, 'data' => $items]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'sku' => 'required|string|max:50|unique:items,sku,NULL,id,company_id,' . $this->getCompanyId(),
            'name_en' => 'required|string|max:255',
            'name_bn' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'category_id' => 'required|exists:item_categories,id',
            'uom_id' => 'required|exists:unit_of_measures,id',
            'reorder_level' => 'nullable|numeric|min:0',
            'reorder_qty' => 'nullable|numeric|min:0',
            'vat_rate_id' => 'nullable|exists:vat_rates,id',
            'is_batch_enabled' => 'boolean',
            'is_expirable' => 'boolean',
            'barcode' => 'nullable|string|max:100',
            'is_active' => 'boolean',
        ]);

        $validated['company_id'] = $this->getCompanyId();
        $validated['created_by'] = auth()->id();

        $item = Item::create($validated);
        $item->load(['category', 'uom']);

        return response()->json([
            'success' => true,
            'message' => 'Item created successfully',
            'data' => $item
        ], 201);
    }

    public function show(string $id): JsonResponse
    {
        $item = Item::forCompany($this->getCompanyId())
            ->with(['category', 'uom', 'vatRate'])
            ->findOrFail($id);
        return response()->json(['success' => true, 'data' => $item]);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $item = Item::forCompany($this->getCompanyId())->findOrFail($id);

        $validated = $request->validate([
            'sku' => [
                'required',
                'string',
                'max:50',
                Rule::unique('items', 'sku')
                    ->ignore($item->id)
                    ->where('company_id', $this->getCompanyId())
            ],
            'name_en' => 'required|string|max:255',
            'name_bn' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'category_id' => 'required|exists:item_categories,id',
            'uom_id' => 'required|exists:unit_of_measures,id',
            'reorder_level' => 'nullable|numeric|min:0',
            'reorder_qty' => 'nullable|numeric|min:0',
            'vat_rate_id' => 'nullable|exists:vat_rates,id',
            'is_batch_enabled' => 'boolean',
            'is_expirable' => 'boolean',
            'barcode' => 'nullable|string|max:100',
            'is_active' => 'boolean',
        ]);

        $item->update($validated);
        $item->load(['category', 'uom', 'vatRate']);

        return response()->json([
            'success' => true,
            'message' => 'Item updated successfully',
            'data' => $item
        ]);
    }

    public function destroy(string $id): JsonResponse
    {
        $item = Item::forCompany($this->getCompanyId())->findOrFail($id);
        $item->delete();

        return response()->json([
            'success' => true,
            'message' => 'Item deleted successfully'
        ]);
    }
}
