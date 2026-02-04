<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Traits\HandlesCompanyScope;
use App\Models\ItemCategory;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    use HandlesCompanyScope;

    public function index(Request $request): JsonResponse
    {
        $companyId = $this->getCompanyId();
        $categories = ItemCategory::forCompany($companyId)->orderBy('name_en')->get();

        return response()->json([
            'success' => true,
            'data' => $categories,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name_en' => 'required|string|max:200',
            'name_bn' => 'nullable|string|max:200',
            'description' => 'nullable|string|max:500',
            'is_active' => 'nullable|boolean',
        ]);

        $validated['company_id'] = $this->getCompanyId();
        $category = ItemCategory::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Category created successfully',
            'data' => $category,
        ], 201);
    }

    public function show($id): JsonResponse
    {
        $companyId = $this->getCompanyId();
        $category = ItemCategory::forCompany($companyId)->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $category,
        ]);
    }

    public function update(Request $request, $id): JsonResponse
    {
        $companyId = $this->getCompanyId();
        $category = ItemCategory::forCompany($companyId)->findOrFail($id);

        $validated = $request->validate([
            'name_en' => 'required|string|max:200',
            'name_bn' => 'nullable|string|max:200',
            'description' => 'nullable|string|max:500',
            'is_active' => 'nullable|boolean',
        ]);

        $category->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Category updated successfully',
            'data' => $category,
        ]);
    }

    public function destroy($id): JsonResponse
    {
        $companyId = $this->getCompanyId();
        $category = ItemCategory::forCompany($companyId)->findOrFail($id);
        $category->delete();

        return response()->json([
            'success' => true,
            'message' => 'Category deleted successfully',
        ]);
    }
}
