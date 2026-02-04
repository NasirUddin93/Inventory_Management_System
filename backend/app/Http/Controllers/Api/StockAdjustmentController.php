<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\StockAdjustment;
use App\Services\AuditService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\Rule;
use App\Http\Traits\HandlesCompanyScope;

class StockAdjustmentController extends Controller
{
    use HandlesCompanyScope;
    protected AuditService $auditService;

    public function __construct(AuditService $auditService)
    {
        $this->auditService = $auditService;
    }

    /**
     * GET /api/v1/stock-adjustments
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $adjustments = StockAdjustment::where('company_id', $this->getCompanyId())
                                           ->with(['warehouse', 'items'])
                                           ->get();

            return response()->json([
                'success' => true,
                'data' => $adjustments,
            ]);
        } catch (\Exception $e) {
            \Log::error('StockAdjustment Index Error: ' . $e->getMessage(), ['trace' => $e->getTraceAsString()]);
            return response()->json([
                'success' => false,
                'message' => 'Failed to load stock adjustments: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * POST /api/v1/stock-adjustments
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'warehouse_id' => 'required|exists:warehouses,id',
            'adjustment_number' => 'required|unique:stock_adjustments',
            'reason' => 'required|in:damaged,expired,lost,inventory_count,other',
            'notes' => 'nullable|string|max:500',
        ]);

        $validated['company_id'] = $this->getCompanyId();
        $validated['adjusted_by'] = auth()->user()->name;
        $adjustment = $this->auditService->createAdjustment($validated);

        return response()->json([
            'success' => true,
            'message' => 'Stock Adjustment created successfully',
            'data' => $adjustment->load(['warehouse', 'items']),
        ], 201);
    }

    /**
     * GET /api/v1/stock-adjustments/{id}
     */
    public function show($id): JsonResponse
    {
        $adjustment = StockAdjustment::findOrFail($id);
        $adjustment->load(['warehouse', 'items.item']);

        return response()->json([
            'success' => true,
            'data' => $adjustment,
        ]);
    }

    /**
     * PUT /api/v1/stock-adjustments/{id}
     */
    public function update(Request $request, $id): JsonResponse
    {
        $adjustment = StockAdjustment::findOrFail($id);

        if ($adjustment->status !== 'draft') {
            return response()->json([
                'success' => false,
                'message' => 'Can only edit draft adjustments',
            ], 422);
        }

        $validated = $request->validate([
            'warehouse_id' => 'required|exists:warehouses,id',
            'adjustment_number' => [
                'required',
                Rule::unique('stock_adjustments', 'adjustment_number')->ignore($adjustment->id),
            ],
            'reason' => 'required|in:damaged,expired,lost,inventory_count,other',
            'notes' => 'nullable|string|max:500',
        ]);

        $adjustment->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Stock Adjustment updated successfully',
            'data' => $adjustment->load(['warehouse', 'items']),
        ]);
    }

    /**
     * POST /api/v1/stock-adjustments/{id}/add-item
     */
    public function addItem($id, Request $request): JsonResponse
    {
        $adjustment = StockAdjustment::findOrFail($id);

        $validated = $request->validate([
            'item_id' => 'required|exists:items,id',
            'batch_id' => 'required|exists:batches,id',
            'quantity_after' => 'required|numeric|min:0',
        ]);

        $adjItem = $this->auditService->addAdjustmentItem(
            $adjustment,
            $validated['item_id'],
            $validated['batch_id'],
            $validated['quantity_after']
        );

        return response()->json([
            'success' => true,
            'message' => 'Item added to adjustment successfully',
            'data' => $adjItem,
        ]);
    }

    /**
     * POST /api/v1/stock-adjustments/{id}/approve
     */
    public function approve($id): JsonResponse
    {
        $adjustment = StockAdjustment::findOrFail($id);

        if ($adjustment->status !== 'draft') {
            return response()->json([
                'success' => false,
                'message' => 'Can only approve draft adjustments',
            ], 422);
        }

        if ($this->auditService->approveAdjustment($adjustment, auth()->id())) {
            return response()->json([
                'success' => true,
                'message' => 'Stock Adjustment approved successfully',
                'data' => $adjustment->load(['warehouse', 'items']),
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Failed to approve adjustment',
        ], 422);
    }

    /**
     * GET /api/v1/stock-adjustments/{id}/variances
     */
    public function getVariances($id): JsonResponse
    {
        $adjustment = StockAdjustment::findOrFail($id);
        $items = $adjustment->items()->get();

        $variances = $items->map(function ($item) {
            return [
                'item_id' => $item->item_id,
                'item_code' => $item->item->code,
                'item_name' => $item->item->name,
                'quantity_before' => $item->quantity_before,
                'quantity_after' => $item->quantity_after,
                'variance' => $item->variance,
                'variance_type' => $item->variance > 0 ? 'surplus' : 'shortage',
            ];
        });

        return response()->json([
            'success' => true,
            'data' => $variances,
        ]);
    }

    /**
     * DELETE /api/v1/stock-adjustments/{id}
     */
    public function destroy($id): JsonResponse
    {
        $adjustment = StockAdjustment::findOrFail($id);

        if ($adjustment->status !== 'draft') {
            return response()->json([
                'success' => false,
                'message' => 'Can only delete draft adjustments',
            ], 422);
        }

        $adjustment->delete();

        return response()->json([
            'success' => true,
            'message' => 'Stock Adjustment deleted successfully',
        ]);
    }
}

