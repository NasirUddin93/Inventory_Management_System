<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\GoodsReceiveNote;
use App\Models\GrnItem;
use App\Models\Company;
use App\Models\PurchaseOrder;
use App\Services\PurchaseService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class GoodsReceiveNoteController extends Controller
{
    protected PurchaseService $purchaseService;

    public function __construct(PurchaseService $purchaseService)
    {
        $this->purchaseService = $purchaseService;
    }

    /**
     * GET /api/goods-receive-notes
     */
    public function index(Request $request): JsonResponse
    {
        $company = Company::first();
        if (!$company) {
            return response()->json(['success' => false, 'message' => 'No company found'], 404);
        }

        $grnList = GoodsReceiveNote::where('company_id', $company->id)
                                    ->with(['purchaseOrder.supplier', 'warehouse', 'items.item'])
                                    ->get();

        return response()->json([
            'success' => true,
            'data' => $grnList,
        ]);
    }

    /**
     * POST /api/goods-receive-notes
     */
    public function store(Request $request): JsonResponse
    {
        $company = Company::first();
        if (!$company) {
            return response()->json(['success' => false, 'message' => 'No company found'], 404);
        }

        $validated = $request->validate([
            'purchase_order_id' => 'required|exists:purchase_orders,id',
            'received_date' => 'nullable|date',
            'items' => 'required|array|min:1',
            'items.*.po_item_id' => 'required|exists:purchase_order_items,id',
            'items.*.received_quantity' => 'required|numeric|min:0.001',
            'items.*.batch_number' => 'nullable|string',
            'items.*.expiry_date' => 'nullable|date',
        ]);

        $po = PurchaseOrder::findOrFail($validated['purchase_order_id']);

        // Generate GRN number
        $lastGrn = GoodsReceiveNote::where('company_id', $company->id)
                                    ->orderByDesc('id')
                                    ->first();
        $nextNumber = ($lastGrn ? intval(substr($lastGrn->grn_number, -3)) + 1 : 1);
        $grnNumber = 'GRN-' . date('Y') . '-' . str_pad($nextNumber, 3, '0', STR_PAD_LEFT);

        $grn = GoodsReceiveNote::create([
            'company_id' => $company->id,
            'grn_number' => $grnNumber,
            'purchase_order_id' => $po->id,
            'warehouse_id' => $po->warehouse_id,
            'received_date' => $validated['received_date'] ?? now(),
            'status' => 'Received',
        ]);

        // Create GRN items
        foreach ($validated['items'] as $item) {
            GrnItem::create([
                'grn_id' => $grn->id,
                'po_item_id' => $item['po_item_id'],
                'received_quantity' => $item['received_quantity'],
                'batch_number' => $item['batch_number'] ?? null,
                'expiry_date' => $item['expiry_date'] ?? null,
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'GRN created successfully',
            'data' => $grn->load(['purchaseOrder.supplier', 'warehouse', 'items']),
        ], 201);
    }

    /**
     * GET /api/goods-receive-notes/{id}
     */
    public function show($id): JsonResponse
    {
        $grn = GoodsReceiveNote::findOrFail($id);
        $grn->load(['purchaseOrder.supplier', 'warehouse', 'items.item']);

        return response()->json([
            'success' => true,
            'data' => $grn,
        ]);
    }

    /**
     * POST /api/goods-receive-notes/{id}/approve
     */
    public function approve($id): JsonResponse
    {
        $grn = GoodsReceiveNote::findOrFail($id);

        $grn->update(['status' => 'Approved']);

        return response()->json([
            'success' => true,
            'message' => 'GRN approved successfully',
            'data' => $grn->load(['purchaseOrder', 'items']),
        ]);
    }

    /**
     * POST /api/goods-receive-notes/{id}/receive-item
     */
    public function receiveItem($id, Request $request): JsonResponse
    {
        $grn = GoodsReceiveNote::findOrFail($id);

        $validated = $request->validate([
            'po_item_id' => 'required|exists:purchase_order_items,id',
            'received_quantity' => 'required|numeric|min:0.001',
            'batch_number' => 'nullable|string',
            'expiry_date' => 'nullable|date',
        ]);

        $grnItem = GrnItem::create([
            'grn_id' => $grn->id,
            'po_item_id' => $validated['po_item_id'],
            'received_quantity' => $validated['received_quantity'],
            'batch_number' => $validated['batch_number'] ?? null,
            'expiry_date' => $validated['expiry_date'] ?? null,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Item received successfully',
            'data' => $grnItem,
        ]);
    }
}
