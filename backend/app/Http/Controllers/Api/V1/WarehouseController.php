<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Traits\HandlesCompanyScope;
use App\Models\Warehouse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class WarehouseController extends Controller
{
    use HandlesCompanyScope;

    public function index(): JsonResponse
    {
        $warehouses = Warehouse::forCompany($this->getCompanyId())->get();
        return response()->json(['success' => true, 'data' => $warehouses]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'code' => 'required|string|max:50|unique:warehouses,code,NULL,id,company_id,' . $this->getCompanyId(),
            'name_en' => 'required|string|max:255',
            'name_bn' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:500',
            'is_active' => 'boolean',
        ]);

        $validated['company_id'] = $this->getCompanyId();
        $warehouse = Warehouse::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Warehouse created successfully',
            'data' => $warehouse
        ], 201);
    }

    public function show(string $id): JsonResponse
    {
        $warehouse = Warehouse::forCompany($this->getCompanyId())->findOrFail($id);
        return response()->json(['success' => true, 'data' => $warehouse]);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $warehouse = Warehouse::forCompany($this->getCompanyId())->findOrFail($id);

        $validated = $request->validate([
            'code' => [
                'required',
                'string',
                'max:50',
                Rule::unique('warehouses', 'code')
                    ->ignore($warehouse->id)
                    ->where('company_id', $this->getCompanyId())
            ],
            'name_en' => 'required|string|max:255',
            'name_bn' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:500',
            'is_active' => 'boolean',
        ]);

        $warehouse->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Warehouse updated successfully',
            'data' => $warehouse
        ]);
    }

    public function destroy(string $id): JsonResponse
    {
        $warehouse = Warehouse::forCompany($this->getCompanyId())->findOrFail($id);
        $warehouse->delete();

        return response()->json([
            'success' => true,
            'message' => 'Warehouse deleted successfully'
        ]);
    }
}
