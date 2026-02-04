<?php

namespace App\Services;

use App\Models\StockBalance;
use App\Models\StockTransaction;
use Illuminate\Support\Facades\DB;

class ReportService
{
    /**
     * Stock summary by warehouse
     */
    public function getStockSummaryByWarehouse($company_id)
    {
        return DB::table('stock_balances')
            ->join('warehouses', 'warehouses.id', '=', 'stock_balances.warehouse_id')
            ->join('items', 'items.id', '=', 'stock_balances.item_id')
            ->where('stock_balances.company_id', $company_id)
            ->select(
                'warehouses.name_en as warehouse',
                DB::raw('COUNT(DISTINCT stock_balances.item_id) as item_count'),
                DB::raw('SUM(stock_balances.quantity_on_hand) as total_quantity'),
                DB::raw('SUM(stock_balances.quantity_reserved) as reserved_quantity'),
                DB::raw('SUM(stock_balances.quantity_on_hand - stock_balances.quantity_reserved) as available_quantity')
            )
            ->groupBy('warehouses.id', 'warehouses.name_en')
            ->get();
    }

    /**
     * Stock summary by item
     */
    public function getStockSummaryByItem($company_id, $warehouse_id = null)
    {
        $query = DB::table('stock_balances')
            ->join('items', 'items.id', '=', 'stock_balances.item_id')
            ->join('item_categories', 'item_categories.id', '=', 'items.category_id')
            ->where('stock_balances.company_id', $company_id)
            ->select(
                'items.id',
                'items.sku',
                'items.name_en as item_name',
                'item_categories.name_en as category',
                DB::raw('SUM(stock_balances.quantity_on_hand) as total_quantity'),
                DB::raw('SUM(stock_balances.quantity_reserved) as reserved_quantity'),
                DB::raw('SUM(stock_balances.quantity_on_hand - stock_balances.quantity_reserved) as available_quantity')
            );

        if ($warehouse_id) {
            $query->where('stock_balances.warehouse_id', $warehouse_id);
        }

        return $query->groupBy('items.id', 'items.sku', 'items.name_en', 'item_categories.name_en')
                     ->get();
    }

    /**
     * Low stock items
     */
    public function getLowStockItems($company_id, $warehouse_id = null)
    {
        $query = DB::table('stock_balances')
            ->join('items', 'items.id', '=', 'stock_balances.item_id')
            ->where('stock_balances.company_id', $company_id)
            ->whereRaw('stock_balances.quantity_on_hand <= items.reorder_level')
            ->select(
                'items.sku',
                'items.name_en as item_name',
                'stock_balances.quantity_on_hand',
                'items.reorder_level',
                DB::raw('items.reorder_level - stock_balances.quantity_on_hand as shortage')
            );

        if ($warehouse_id) {
            $query->where('stock_balances.warehouse_id', $warehouse_id);
        }

        return $query->orderBy('shortage', 'desc')
                     ->get();
    }

    /**
     * Stock movement history
     */
    public function getStockMovement($company_id, $item_id = null, $warehouse_id = null, $days = 30)
    {
        $startDate = now()->subDays($days);

        $query = DB::table('stock_transactions')
            ->join('items', 'items.id', '=', 'stock_transactions.item_id')
            ->where('stock_transactions.company_id', $company_id)
            ->where('stock_transactions.transaction_date', '>=', $startDate)
            ->select(
                'items.sku',
                'items.name_en as item_name',
                'stock_transactions.transaction_type',
                'stock_transactions.quantity',
                'stock_transactions.transaction_date',
                'stock_transactions.unit_cost',
                'stock_transactions.reference_number'
            );

        if ($item_id) {
            $query->where('stock_transactions.item_id', $item_id);
        }

        if ($warehouse_id) {
            $query->where('stock_transactions.warehouse_id', $warehouse_id);
        }

        return $query->orderBy('stock_transactions.transaction_date', 'desc')
                     ->get();
    }

    /**
     * Purchase analytics
     */
    public function getPurchaseAnalytics($company_id, $months = 3)
    {
        $startDate = now()->subMonths($months)->startOfMonth();

        return DB::table('purchase_orders')
            ->join('suppliers', 'suppliers.id', '=', 'purchase_orders.supplier_id')
            ->join('purchase_order_items', 'purchase_order_items.po_id', '=', 'purchase_orders.id')
            ->where('purchase_orders.company_id', $company_id)
            ->where('purchase_orders.created_at', '>=', $startDate)
            ->select(
                'suppliers.name_en as supplier',
                DB::raw('COUNT(DISTINCT purchase_orders.id) as po_count'),
                DB::raw('COUNT(DISTINCT purchase_order_items.item_id) as unique_items'),
                DB::raw('SUM(purchase_order_items.line_total) as total_amount')
            )
            ->groupBy('suppliers.id', 'suppliers.name_en')
            ->orderBy('total_amount', 'desc')
            ->get();
    }

    /**
     * Sales analytics
     */
    public function getSalesAnalytics($company_id, $months = 3)
    {
        $startDate = now()->subMonths($months)->startOfMonth();

        return DB::table('sales_orders')
            ->join('customers', 'customers.id', '=', 'sales_orders.customer_id')
            ->join('sales_order_items', 'sales_order_items.so_id', '=', 'sales_orders.id')
            ->where('sales_orders.company_id', $company_id)
            ->where('sales_orders.created_at', '>=', $startDate)
            ->select(
                'customers.name as customer',
                DB::raw('COUNT(DISTINCT sales_orders.id) as so_count'),
                DB::raw('COUNT(DISTINCT sales_order_items.item_id) as unique_items'),
                DB::raw('SUM(sales_order_items.line_total) as total_amount'),
                'sales_orders.status'
            )
            ->groupBy('customers.id', 'customers.name', 'sales_orders.status')
            ->orderBy('total_amount', 'desc')
            ->get();
    }

    /**
     * Inventory valuation
     */
    public function getInventoryValuation($company_id, $warehouse_id = null)
    {
        $query = DB::table('stock_balances')
            ->join('items', 'items.id', '=', 'stock_balances.item_id')
            ->where('stock_balances.company_id', $company_id)
            ->select(
                'items.sku',
                'items.name_en as item_name',
                'stock_balances.quantity_on_hand',
                DB::raw('stock_balances.quantity_on_hand * stock_balances.unit_cost as valuation')
            );

        if ($warehouse_id) {
            $query->where('stock_balances.warehouse_id', $warehouse_id);
        }

        return $query->get();
    }

    /**
     * VAT reconciliation report
     */
    public function getVatReconciliation($company_id, $startDate, $endDate)
    {
        $purchases = DB::table('purchase_order_items')
            ->join('purchase_orders', 'purchase_orders.id', '=', 'purchase_order_items.po_id')
            ->where('purchase_orders.company_id', $company_id)
            ->whereBetween('purchase_orders.created_at', [$startDate, $endDate])
            ->select(
                DB::raw("'PURCHASE' as type"),
                'purchase_order_items.vat_rate_snapshot as rate',
                DB::raw('SUM(purchase_order_items.line_total) as amount'),
                DB::raw('SUM(purchase_order_items.vat_amount) as vat')
            )
            ->groupBy('purchase_order_items.vat_rate_snapshot');

        $sales = DB::table('sales_order_items')
            ->join('sales_orders', 'sales_orders.id', '=', 'sales_order_items.so_id')
            ->where('sales_orders.company_id', $company_id)
            ->whereBetween('sales_orders.created_at', [$startDate, $endDate])
            ->select(
                DB::raw("'SALES' as type"),
                'sales_order_items.vat_rate_snapshot as rate',
                DB::raw('SUM(sales_order_items.line_total) as amount'),
                DB::raw('SUM(sales_order_items.vat_amount) as vat')
            )
            ->groupBy('sales_order_items.vat_rate_snapshot')
            ->unionAll($purchases)
            ->get();

        return $sales;
    }

    /**
     * Dashboard KPIs
     */
    public function getDashboardKpis($company_id)
    {
        $stockValue = DB::table('stock_balances')
            ->where('company_id', $company_id)
            ->sum(DB::raw('quantity_on_hand * 0')); // Would need FIFO cost

        $pendingOrders = DB::table('sales_orders')
            ->where('company_id', $company_id)
            ->whereIn('status', ['draft', 'confirmed'])
            ->count();

        $pendingPurchases = DB::table('purchase_orders')
            ->where('company_id', $company_id)
            ->whereIn('status', ['draft', 'submitted'])
            ->count();

        $lowStockCount = DB::table('stock_balances')
            ->join('items', 'items.id', '=', 'stock_balances.item_id')
            ->where('stock_balances.company_id', $company_id)
            ->whereRaw('stock_balances.quantity_on_hand <= items.minimum_stock_level')
            ->count();

        return [
            'total_warehouses' => DB::table('warehouses')->where('company_id', $company_id)->count(),
            'total_items' => DB::table('items')->where('company_id', $company_id)->count(),
            'pending_sales_orders' => $pendingOrders,
            'pending_purchases' => $pendingPurchases,
            'low_stock_items' => $lowStockCount,
            'total_stock_value' => $stockValue,
        ];
    }

    /**
     * Batch Expiry Report - Batches expiring within specified days
     */
    public function getExpiryReport($company_id, $daysAhead = 30, $warehouse_id = null)
    {
        $today = now();
        $expiryDate = now()->addDays($daysAhead);

        $query = DB::table('batches')
            ->join('items', 'items.id', '=', 'batches.item_id')
            ->join('stock_balances', 'stock_balances.batch_id', '=', 'batches.id')
            ->join('warehouses', 'warehouses.id', '=', 'stock_balances.warehouse_id')
            ->where('batches.company_id', $company_id)
            ->whereNotNull('batches.exp_date')
            ->whereBetween('batches.exp_date', [$today, $expiryDate])
            ->select(
                'batches.id',
                'batches.batch_number',
                'items.sku',
                'items.name_en as item_name',
                'batches.mfg_date',
                'batches.exp_date',
                'stock_balances.quantity_on_hand as quantity',
                'warehouses.name_en as warehouse_name',
                DB::raw('DATEDIFF(batches.exp_date, CURDATE()) as days_until_expiry'),
                DB::raw('CASE WHEN DATEDIFF(batches.exp_date, CURDATE()) < 0 THEN "Expired" 
                            WHEN DATEDIFF(batches.exp_date, CURDATE()) <= 7 THEN "Critical" 
                            WHEN DATEDIFF(batches.exp_date, CURDATE()) <= 14 THEN "Urgent" 
                            ELSE "Warning" END as status')
            );

        if ($warehouse_id) {
            $query->where('stock_balances.warehouse_id', $warehouse_id);
        }

        return $query->orderBy('batches.exp_date', 'asc')->get();
    }

    /**
     * Supplier Performance Report - Analytics by supplier
     */
    public function getSupplierPerformance($company_id, $months = 3)
    {
        $startDate = now()->subMonths($months)->startOfMonth();

        return DB::table('suppliers')
            ->leftJoin('purchase_orders', function($join) use ($startDate) {
                $join->on('suppliers.id', '=', 'purchase_orders.supplier_id')
                     ->where('purchase_orders.company_id', DB::table('suppliers')->where('suppliers.id', DB::raw('purchase_orders.supplier_id'))->first()?->company_id ?? 1)
                     ->where('purchase_orders.created_at', '>=', $startDate);
            })
            ->leftJoin('purchase_order_items', 'purchase_order_items.po_id', '=', 'purchase_orders.id')
            ->where('suppliers.company_id', $company_id)
            ->select(
                'suppliers.id',
                'suppliers.name_en as supplier_name',
                'suppliers.contact_person',
                'suppliers.phone',
                DB::raw('COUNT(DISTINCT purchase_orders.id) as total_orders'),
                DB::raw('COUNT(DISTINCT purchase_order_items.item_id) as unique_items'),
                DB::raw('SUM(purchase_order_items.line_total) as total_amount'),
                DB::raw('AVG(DATEDIFF(NOW(), purchase_orders.po_date)) as avg_days_to_delivery'),
                DB::raw('COUNT(CASE WHEN purchase_orders.status = "approved" THEN 1 END) as completed_orders'),
                DB::raw('ROUND(COUNT(CASE WHEN purchase_orders.status = "approved" THEN 1 END) / COUNT(DISTINCT purchase_orders.id) * 100, 2) as completion_rate')
            )
            ->groupBy('suppliers.id', 'suppliers.name_en', 'suppliers.contact_person', 'suppliers.phone')
            ->orderBy('total_amount', 'desc')
            ->get();
    }
}

