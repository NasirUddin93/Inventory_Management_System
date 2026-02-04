<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PurchaseOrder;
use App\Models\SalesOrder;
use App\Models\GoodsReceiveNote;
use App\Models\DeliveryNote;
use App\Models\StockBalance;
use App\Models\Item;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    /**
     * Get dashboard statistics
     */
    public function stats(Request $request)
    {
        // Temporarily use company_id = 1 for testing
        $companyId = 1;

        try {
            $stats = [
                'total_items' => Item::where('company_id', $companyId)->count(),
                'pending_orders' => PurchaseOrder::where('company_id', $companyId)
                    ->where('status', 'DRAFT')
                    ->count(),
                'low_stock_count' => DB::table('stock_balance')
                    ->where('company_id', $companyId)
                    ->where('quantity_on_hand', '<', 50)
                    ->count(),
                'stock_value' => DB::table('stock_balance')
                    ->where('company_id', $companyId)
                    ->sum('quantity_on_hand') ?? 0,
            ];

            return response()->json($stats);
        } catch (\Exception $e) {
            \Log::error('Dashboard stats error: ' . $e->getMessage());
            return response()->json([
                'total_items' => 0,
                'pending_orders' => 0,
                'low_stock_count' => 0,
                'stock_value' => 0,
            ]);
        }
    }

    /**
     * Get recent transactions
     */
    public function recentTransactions(Request $request)
    {
        // Temporarily use company_id = 1 for testing
        $companyId = 1;
        $limit = $request->input('limit', 10);

        try {
            $transactions = collect();

            // Purchase Orders
            $purchaseOrders = PurchaseOrder::where('company_id', $companyId)
                ->with('supplier')
                ->latest()
                ->limit(3)
                ->get()
                ->map(function ($po) {
                    return [
                        'id' => $po->po_number,
                        'type' => 'Purchase Order',
                        'party' => $po->supplier->name_en ?? 'N/A',
                        'date' => $po->po_date ? $po->po_date->format('Y-m-d') : null,
                        'amount' => DB::table('purchase_order_items')->where('po_id', $po->id)->sum(DB::raw('quantity_ordered * unit_price')),
                        'status' => $po->status,
                    ];
                });

            // Sales Orders
            $salesOrders = SalesOrder::where('company_id', $companyId)
                ->with('customer')
                ->latest()
                ->limit(3)
                ->get()
                ->map(function ($so) {
                    return [
                        'id' => $so->so_number,
                        'type' => 'Sales Order',
                        'party' => $so->customer->name_en ?? 'N/A',
                        'date' => $so->so_date ? $so->so_date->format('Y-m-d') : null,
                        'amount' => DB::table('sales_order_items')->where('so_id', $so->id)->sum(DB::raw('quantity_ordered * unit_price')),
                        'status' => $so->status,
                    ];
                });

            $transactions = $purchaseOrders
                ->concat($salesOrders)
                ->sortByDesc('date')
                ->take($limit)
                ->values();

            return response()->json($transactions);
        } catch (\Exception $e) {
            \Log::error('Recent transactions error: ' . $e->getMessage());
            return response()->json([]);
        }
    }

    /**
     * Get warehouse stock distribution
     */
    public function warehouseStock(Request $request)
    {
        // Temporarily use company_id = 1 for testing
        $companyId = 1;

        try {
            $warehouseStock = DB::table('stock_balance')
                ->where('stock_balance.company_id', $companyId)
                ->join('warehouses', 'stock_balance.warehouse_id', '=', 'warehouses.id')
                ->select('warehouses.name_en as warehouse', DB::raw('SUM(stock_balance.quantity_on_hand) as stock'))
                ->groupBy('warehouses.id', 'warehouses.name_en')
                ->orderBy('stock', 'desc')
                ->get();

            return response()->json($warehouseStock);
        } catch (\Exception $e) {
            \Log::error('Warehouse stock error: ' . $e->getMessage());
            return response()->json([]);
        }
    }

    /**
     * Get low stock items
     */
    public function lowStockItems(Request $request)
    {
        // Temporarily use company_id = 1 for testing
        $companyId = 1;
        $limit = $request->input('limit', 10);

        try {
            $lowStockItems = DB::table('stock_balance')
                ->where('stock_balance.company_id', $companyId)
                ->join('items', 'stock_balance.item_id', '=', 'items.id')
                ->join('units_of_measure', 'items.uom_id', '=', 'units_of_measure.id')
                ->where('stock_balance.quantity_on_hand', '<', 50)
                ->select(
                    'items.sku as code',
                    'items.name_en as item',
                    'stock_balance.quantity_on_hand as current',
                    DB::raw('50 as min'),
                    'units_of_measure.code as unit'
                )
                ->orderBy('stock_balance.quantity_on_hand', 'asc')
                ->limit($limit)
                ->get()
                ->map(function ($item) {
                    return [
                        'item' => $item->code . ' - ' . $item->item,
                        'current' => $item->current,
                        'min' => $item->min,
                        'unit' => $item->unit ?? 'PCS',
                    ];
                });

            return response()->json($lowStockItems);
        } catch (\Exception $e) {
            \Log::error('Low stock items error: ' . $e->getMessage());
            return response()->json([]);
        }
    }
}
