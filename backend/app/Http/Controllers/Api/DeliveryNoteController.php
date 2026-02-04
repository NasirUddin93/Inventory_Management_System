<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\DeliveryNote;
use App\Services\SalesService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\Rule;
use App\Http\Traits\HandlesCompanyScope;

class DeliveryNoteController extends Controller
{
    use HandlesCompanyScope;
    protected SalesService $salesService;

    public function __construct(SalesService $salesService)
    {
        $this->salesService = $salesService;
    }

    /**
     * GET /api/v1/delivery-notes
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $dnList = DeliveryNote::where('company_id', $this->getCompanyId())
                                   ->with(['salesOrder', 'items'])
                                   ->get();

            return response()->json([
                'success' => true,
                'data' => $dnList,
            ]);
        } catch (\Exception $e) {
            \Log::error('DeliveryNote Index Error: ' . $e->getMessage(), ['trace' => $e->getTraceAsString()]);
            return response()->json([
                'success' => false,
                'message' => 'Failed to load delivery notes: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * POST /api/v1/delivery-notes
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'so_id' => 'required|exists:sales_orders,id',
            'dn_number' => 'required|unique:delivery_notes',
            'delivered_by' => 'nullable|string|max:100',
        ]);

        $validated['company_id'] = $this->getCompanyId();
        $dn = DeliveryNote::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Delivery Note created successfully',
            'data' => $dn->load(['salesOrder', 'items']),
        ], 201);
    }

    /**
     * GET /api/v1/delivery-notes/{id}
     */
    public function show($id): JsonResponse
    {
        $dn = DeliveryNote::findOrFail($id);
        $dn->load(['salesOrder', 'warehouse', 'items.item']);

        return response()->json([
            'success' => true,
            'data' => $dn,
        ]);
    }

    /**
     * PUT /api/v1/delivery-notes/{id}
     */
    public function update(Request $request, $id): JsonResponse
    {
        $dn = DeliveryNote::findOrFail($id);

        if ($dn->status !== 'draft') {
            return response()->json([
                'success' => false,
                'message' => 'Can only edit draft delivery notes',
            ], 422);
        }

        $validated = $request->validate([
            'so_id' => 'required|exists:sales_orders,id',
            'dn_number' => [
                'required',
                Rule::unique('delivery_notes', 'dn_number')->ignore($dn->id),
            ],
            'delivered_by' => 'nullable|string|max:100',
        ]);

        $dn->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Delivery Note updated successfully',
            'data' => $dn->load(['salesOrder', 'items']),
        ]);
    }

    /**
     * POST /api/v1/delivery-notes/{id}/pack-item
     */
    public function packItem($id, Request $request): JsonResponse
    {
        $dn = DeliveryNote::findOrFail($id);

        $validated = $request->validate([
            'so_item_id' => 'required|exists:sales_order_items,id',
            'item_id' => 'required|exists:items,id',
            'batch_id' => 'required|exists:batches,id',
            'quantity_delivered' => 'required|numeric|min:0.001',
        ]);

        $dnItem = $this->salesService->packDeliveryNoteItem(
            $dn,
            $validated['so_item_id'],
            $validated['item_id'],
            $validated['batch_id'],
            $validated['quantity_delivered']
        );

        return response()->json([
            'success' => true,
            'message' => 'Item packed successfully',
            'data' => $dnItem,
        ]);
    }

    /**
     * POST /api/v1/delivery-notes/{id}/approve
     */
    public function approve($id): JsonResponse
    {
        $dn = DeliveryNote::findOrFail($id);

        if ($dn->status !== 'draft') {
            return response()->json([
                'success' => false,
                'message' => 'Can only approve draft delivery notes',
            ], 422);
        }

        $dn->status = 'approved';
        $dn->save();

        return response()->json([
            'success' => true,
            'message' => 'Delivery Note approved successfully',
            'data' => $dn->load(['salesOrder', 'items']),
        ]);
    }

    /**
     * DELETE /api/v1/delivery-notes/{id}
     */
    public function destroy($id): JsonResponse
    {
        $dn = DeliveryNote::findOrFail($id);

        if ($dn->status !== 'draft') {
            return response()->json([
                'success' => false,
                'message' => 'Can only delete draft delivery notes',
            ], 422);
        }

        $dn->delete();

        return response()->json([
            'success' => true,
            'message' => 'Delivery Note deleted successfully',
        ]);
    }
}

