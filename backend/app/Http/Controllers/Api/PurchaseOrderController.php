<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PurchaseOrder;
use App\Models\Company;
use App\Services\PurchaseService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class PurchaseOrderController extends Controller
{
    protected PurchaseService $purchaseService;

    public function __construct(PurchaseService $purchaseService)
    {
        $this->purchaseService = $purchaseService;
    }

    /**
     * GET /api/purchase-orders
     */
    public function index(Request $request): JsonResponse
    {
        // Use first company for testing (no auth)
        $company = Company::first();
        if (!$company) {
            return response()->json(['success' => false, 'message' => 'No company found'], 404);
        }

        $poList = PurchaseOrder::where('company_id', $company->id)
                                ->with(['supplier', 'warehouse', 'items.item'])
                                ->get();

        return response()->json([
            'success' => true,
            'data' => $poList,
        ]);
    }

    /**
     * POST /api/purchase-orders
     */
    public function store(Request $request): JsonResponse
    {
        $company = Company::first();
        if (!$company) {
            return response()->json(['success' => false, 'message' => 'No company found'], 404);
        }

        $validated = $request->validate([
            'supplier_id' => 'required|exists:suppliers,id',
            'warehouse_id' => 'required|exists:warehouses,id',
            'po_date' => 'nullable|date',
            'expected_delivery_date' => 'nullable|date',
            'notes' => 'nullable|string',
            'items' => 'required|array|min:1',
            'items.*.item_id' => 'required|exists:items,id',
            'items.*.quantity' => 'required|numeric|min:1',
            'items.*.unit_price' => 'required|numeric|min:0',
        ]);

        // Generate PO number
        $lastPo = PurchaseOrder::where('company_id', $company->id)
                                ->orderByDesc('id')
                                ->first();
        $nextNumber = ($lastPo ? intval(substr($lastPo->po_number, -3)) + 1 : 1);
        $poNumber = 'PO-' . date('Y') . '-' . str_pad($nextNumber, 3, '0', STR_PAD_LEFT);

        $po = PurchaseOrder::create([
            'company_id' => $company->id,
            'po_number' => $poNumber,
            'supplier_id' => $validated['supplier_id'],
            'warehouse_id' => $validated['warehouse_id'],
            'po_date' => $validated['po_date'] ?? now(),
            'expected_delivery_date' => $validated['expected_delivery_date'] ?? now()->addDays(7),
            'status' => 'Draft',
            'notes' => $validated['notes'] ?? null,
        ]);

        // Create line items
        foreach ($validated['items'] as $item) {
            $po->items()->create([
                'item_id' => $item['item_id'],
                'quantity' => $item['quantity'],
                'unit_price' => $item['unit_price'],
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Purchase Order created successfully',
            'data' => $po->load(['supplier', 'warehouse', 'items.item']),
        ], 201);
    }

    /**
     * GET /api/purchase-orders/{id}
     */
    public function show($id): JsonResponse
    {
        $po = PurchaseOrder::findOrFail($id);
        $po->load(['supplier', 'warehouse', 'items.item']);

        return response()->json([
            'success' => true,
            'data' => $po,
        ]);
    }

    /**
     * PUT /api/purchase-orders/{id}
     */
    public function update(Request $request, $id): JsonResponse
    {
        $po = PurchaseOrder::findOrFail($id);

        if ($po->status !== 'draft') {
            return response()->json([
                'success' => false,
                'message' => 'Can only edit draft purchase orders',
            ], 422);
        }

        // Validate the request
        $validated = $request->validate([
            'supplier_id' => 'required|integer|exists:suppliers,id',
            'warehouse_id' => 'required|integer|exists:warehouses,id',
            'po_date' => 'nullable|date',
            'expected_delivery_date' => 'nullable|date',
            'notes' => 'nullable|string|max:500',
            'items' => 'nullable|array',
            'items.*.item_id' => 'required|integer|exists:items,id',
            'items.*.quantity_ordered' => 'required|numeric|min:0.01',
            'items.*.unit_price' => 'required|numeric|min:0',
        ]);

        // Update PO basic fields
        $po->update([
            'supplier_id' => $validated['supplier_id'],
            'warehouse_id' => $validated['warehouse_id'],
            'po_date' => $validated['po_date'] ?? $po->po_date,
            'expected_delivery_date' => $validated['expected_delivery_date'] ?? $po->expected_delivery_date,
            'notes' => $validated['notes'] ?? $po->notes,
        ]);

        // Update items if provided
        if (isset($validated['items']) && is_array($validated['items'])) {
            // Delete existing items
            $po->items()->delete();
            
            // Create new items
            foreach ($validated['items'] as $itemData) {
                $po->items()->create([
                    'item_id' => $itemData['item_id'],
                    'quantity_ordered' => $itemData['quantity_ordered'],
                    'unit_price' => $itemData['unit_price'],
                    'line_total' => $itemData['quantity_ordered'] * $itemData['unit_price'],
                ]);
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Purchase Order updated successfully',
            'data' => $po->load(['supplier', 'warehouse', 'items.item']),
        ]);
    }

    /**
     * POST /api/purchase-orders/{id}/approve
     */
    public function approve($id): JsonResponse
    {
        $po = PurchaseOrder::findOrFail($id);

        if (!$this->purchaseService->approvePurchaseOrder($po)) {
            return response()->json([
                'success' => false,
                'message' => 'Cannot approve from current status',
            ], 422);
        }

        return response()->json([
            'success' => true,
            'message' => 'Purchase Order approved successfully',
            'data' => $po->load(['supplier', 'items']),
        ]);
    }

    /**
     * DELETE /api/purchase-orders/{id}
     */
    public function destroy($id): JsonResponse
    {
        $po = PurchaseOrder::findOrFail($id);

        if ($po->status !== 'draft') {
            return response()->json([
                'success' => false,
                'message' => 'Can only delete draft purchase orders',
            ], 422);
        }

        $po->delete();

        return response()->json([
            'success' => true,
            'message' => 'Purchase Order deleted successfully',
        ]);
    }
}
