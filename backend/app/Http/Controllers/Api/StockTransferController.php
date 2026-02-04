<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\StockTransfer;
use App\Services\TransferService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\Rule;
use App\Http\Traits\HandlesCompanyScope;

class StockTransferController extends Controller
{
    use HandlesCompanyScope;
    protected TransferService $transferService;

    public function __construct(TransferService $transferService)
    {
        $this->transferService = $transferService;
    }

    /**
     * GET /api/v1/stock-transfers
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $transfers = StockTransfer::where('company_id', $this->getCompanyId())
                                       ->with(['fromWarehouse', 'toWarehouse', 'items'])
                                       ->get();

            return response()->json([
                'success' => true,
                'data' => $transfers,
            ]);
        } catch (\Exception $e) {
            \Log::error('StockTransfer Index Error: ' . $e->getMessage(), ['trace' => $e->getTraceAsString()]);
            return response()->json([
                'success' => false,
                'message' => 'Failed to load stock transfers: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * POST /api/v1/stock-transfers
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'from_warehouse_id' => 'required|exists:warehouses,id',
            'to_warehouse_id' => 'required|exists:warehouses,id|different:from_warehouse_id',
            'transfer_number' => 'required|unique:stock_transfers',
        ]);

        if ($validated['from_warehouse_id'] === $validated['to_warehouse_id']) {
            return response()->json([
                'success' => false,
                'message' => 'Source and destination warehouses must be different',
            ], 422);
        }

        $validated['company_id'] = $this->getCompanyId();
        $transfer = $this->transferService->createTransfer($validated);

        return response()->json([
            'success' => true,
            'message' => 'Stock Transfer created successfully',
            'data' => $transfer->load(['fromWarehouse', 'toWarehouse', 'items']),
        ], 201);
    }

    /**
     * GET /api/v1/stock-transfers/{id}
     */
    public function show($id): JsonResponse
    {
        $transfer = StockTransfer::findOrFail($id);
        $transfer->load(['fromWarehouse', 'toWarehouse', 'items.item']);

        return response()->json([
            'success' => true,
            'data' => $transfer,
        ]);
    }

    /**
     * PUT /api/v1/stock-transfers/{id}
     */
    public function update(Request $request, $id): JsonResponse
    {
        $transfer = StockTransfer::findOrFail($id);

        if ($transfer->status !== 'draft') {
            return response()->json([
                'success' => false,
                'message' => 'Can only edit draft transfers',
            ], 422);
        }

        $validated = $request->validate([
            'from_warehouse_id' => 'required|exists:warehouses,id',
            'to_warehouse_id' => 'required|exists:warehouses,id|different:from_warehouse_id',
            'transfer_number' => [
                'required',
                Rule::unique('stock_transfers', 'transfer_number')->ignore($transfer->id),
            ],
        ]);

        if ($validated['from_warehouse_id'] === $validated['to_warehouse_id']) {
            return response()->json([
                'success' => false,
                'message' => 'Source and destination warehouses must be different',
            ], 422);
        }

        $transfer->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Stock Transfer updated successfully',
            'data' => $transfer->load(['fromWarehouse', 'toWarehouse', 'items']),
        ]);
    }

    /**
     * POST /api/v1/stock-transfers/{id}/add-item
     */
    public function addItem($id, Request $request): JsonResponse
    {
        $transfer = StockTransfer::findOrFail($id);

        $validated = $request->validate([
            'item_id' => 'required|exists:items,id',
            'batch_id' => 'required|exists:batches,id',
            'quantity_transferred' => 'required|numeric|min:0.001',
        ]);

        try {
            $item = $this->transferService->addTransferItem(
                $transfer,
                $validated['item_id'],
                $validated['batch_id'],
                $validated['quantity_transferred']
            );

            return response()->json([
                'success' => true,
                'message' => 'Item added to transfer successfully',
                'data' => $item,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 422);
        }
    }

    /**
     * POST /api/v1/stock-transfers/{id}/ship
     */
    public function ship($id): JsonResponse
    {
        $transfer = StockTransfer::findOrFail($id);

        if ($transfer->status !== 'draft') {
            return response()->json([
                'success' => false,
                'message' => 'Can only ship draft transfers',
            ], 422);
        }

        if ($this->transferService->shipTransfer($transfer)) {
            return response()->json([
                'success' => true,
                'message' => 'Transfer shipped successfully',
                'data' => $transfer->load(['fromWarehouse', 'toWarehouse', 'items']),
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Failed to ship transfer',
        ], 422);
    }

    /**
     * POST /api/v1/stock-transfers/{id}/receive
     */
    public function receive($id, Request $request): JsonResponse
    {
        $transfer = StockTransfer::findOrFail($id);

        if ($transfer->status !== 'shipped') {
            return response()->json([
                'success' => false,
                'message' => 'Can only receive shipped transfers',
            ], 422);
        }

        $validated = $request->validate([
            'items' => 'required|array',
            'items.*.item_id' => 'required|exists:items,id',
            'items.*.quantity_received' => 'required|numeric|min:0',
        ]);

        $itemsReceived = collect($validated['items'])->mapWithKeys(function ($item) {
            return [$item['item_id'] => $item['quantity_received']];
        })->toArray();

        if ($this->transferService->receiveTransfer($transfer, $itemsReceived)) {
            return response()->json([
                'success' => true,
                'message' => 'Transfer received successfully',
                'data' => $transfer->load(['fromWarehouse', 'toWarehouse', 'items']),
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Failed to receive transfer',
        ], 422);
    }
}

