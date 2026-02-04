<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Traits\HandlesCompanyScope;
use App\Models\StockBalance;
use App\Services\StockService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class StockBalanceController extends Controller
{
    use HandlesCompanyScope;

    protected StockService $stockService;

    public function __construct(StockService $stockService)
    {
        $this->stockService = $stockService;
    }

    /**
     * GET /api/stock-balances
     */
    public function index(Request $request): JsonResponse
    {
        $companyId = $this->getCompanyId();

        $query = StockBalance::where('company_id', $companyId)
                              ->with(['item', 'warehouse', 'batch']);

        // Filter by warehouse
        if ($request->has('warehouse_id')) {
            $query->where('warehouse_id', $request->warehouse_id);
        }

        // Filter by item
        if ($request->has('item_id')) {
            $query->where('item_id', $request->item_id);
        }

        // Filter low stock
        if ($request->get('low_stock') === 'true') {
            $query->whereRaw('quantity_on_hand <= minimum_stock_level');
        }

        $balances = $query->paginate(20);

        return response()->json([
            'success' => true,
            'data' => $balances,
        ]);
    }

    /**
     * GET /api/stock-balances/warehouse/{warehouse_id}
     */
    public function byWarehouse($warehouse_id): JsonResponse
    {
        $companyId = $this->getCompanyId();
        $balances = StockBalance::where('company_id', $companyId)
                                 ->where('warehouse_id', $warehouse_id)
                                 ->with(['item', 'batch'])
                                 ->paginate(20);

        return response()->json([
            'success' => true,
            'data' => $balances,
        ]);
    }

    /**
     * GET /api/stock-balances/item/{item_id}
     */
    public function byItem($item_id): JsonResponse
    {
        $companyId = $this->getCompanyId();
        $balances = StockBalance::where('company_id', $companyId)
                                 ->where('item_id', $item_id)
                                 ->with(['warehouse', 'batch'])
                                 ->get();

        return response()->json([
            'success' => true,
            'data' => $balances,
        ]);
    }

    /**
     * GET /api/stock-balances/{id}
     */
    public function show($id): JsonResponse
    {
        $balance = StockBalance::findOrFail($id);
        $balance->load(['company', 'item', 'warehouse', 'batch']);

        return response()->json([
            'success' => true,
            'data' => $balance,
        ]);
    }

    /**
     * GET /api/stock-balances/available/{item_id}
     */
    public function getAvailable($item_id, Request $request): JsonResponse
    {
        $companyId = $this->getCompanyId();
        $warehouse_id = $request->get('warehouse_id');

        $available = $this->stockService->getAvailableStock(
            $companyId,
            $item_id,
            $warehouse_id
        );

        return response()->json([
            'success' => true,
            'data' => [
                'available_quantity' => $available,
            ],
        ]);
    }
}
