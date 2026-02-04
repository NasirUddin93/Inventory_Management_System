<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Traits\HandlesCompanyScope;
use App\Services\ReportService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ReportController extends Controller
{
    use HandlesCompanyScope;

    protected ReportService $reportService;

    public function __construct(ReportService $reportService)
    {
        $this->reportService = $reportService;
    }

    /**
     * GET /api/v1/reports/stock-summary
     */
    public function stockSummary(Request $request): JsonResponse
    {
        $companyId = $this->getCompanyId();
        $warehouse_id = $request->get('warehouse_id');

        $summary = $this->reportService->getStockSummaryByItem($companyId, $warehouse_id);

        return response()->json([
            'success' => true,
            'data' => $summary,
        ]);
    }

    /**
     * GET /api/v1/reports/stock-by-warehouse
     */
    public function stockByWarehouse(): JsonResponse
    {
        $companyId = $this->getCompanyId();
        $summary = $this->reportService->getStockSummaryByWarehouse($companyId);

        return response()->json([
            'success' => true,
            'data' => $summary,
        ]);
    }

    /**
     * GET /api/v1/reports/low-stock
     */
    public function lowStock(Request $request): JsonResponse
    {
        $companyId = $this->getCompanyId();
        $warehouse_id = $request->get('warehouse_id');

        $items = $this->reportService->getLowStockItems($companyId, $warehouse_id);

        return response()->json([
            'success' => true,
            'data' => $items,
        ]);
    }

    /**
     * GET /api/v1/reports/stock-movement
     */
    public function stockMovement(Request $request): JsonResponse
    {
        $companyId = $this->getCompanyId();
        $item_id = $request->get('item_id');
        $warehouse_id = $request->get('warehouse_id');
        $days = $request->get('days', 30);

        $movement = $this->reportService->getStockMovement(
            $companyId,
            $item_id,
            $warehouse_id,
            $days
        );

        return response()->json([
            'success' => true,
            'data' => $movement,
        ]);
    }

    /**
     * GET /api/v1/reports/purchase-analytics
     */
    public function purchaseAnalytics(Request $request): JsonResponse
    {
        $companyId = $this->getCompanyId();
        $months = $request->get('months', 3);

        $analytics = $this->reportService->getPurchaseAnalytics($companyId, $months);

        return response()->json([
            'success' => true,
            'data' => $analytics,
        ]);
    }

    /**
     * GET /api/v1/reports/sales-analytics
     */
    public function salesAnalytics(Request $request): JsonResponse
    {
        $companyId = $this->getCompanyId();
        $months = $request->get('months', 3);

        $analytics = $this->reportService->getSalesAnalytics($companyId, $months);

        return response()->json([
            'success' => true,
            'data' => $analytics,
        ]);
    }

    /**
     * GET /api/v1/reports/vat-summary
     */
    public function vatSummary(Request $request): JsonResponse
    {
        $companyId = $this->getCompanyId();

        $startDate = $request->get('start_date') ?? now()->startOfMonth();
        $endDate = $request->get('end_date') ?? now()->endOfMonth();

        $vat = $this->reportService->getVatReconciliation($companyId, $startDate, $endDate);

        return response()->json([
            'success' => true,
            'data' => $vat,
        ]);
    }

    /**
     * GET /api/v1/reports/inventory-valuation
     */
    public function inventoryValuation(Request $request): JsonResponse
    {
        $companyId = $this->getCompanyId();
        $warehouse_id = $request->get('warehouse_id');

        $valuation = $this->reportService->getInventoryValuation($companyId, $warehouse_id);

        return response()->json([
            'success' => true,
            'data' => $valuation,
        ]);
    }

    /**
     * GET /api/v1/reports/dashboard-kpis
     */
    public function dashboardKpis(): JsonResponse
    {
        $companyId = $this->getCompanyId();
        $kpis = $this->reportService->getDashboardKpis($companyId);

        return response()->json([
            'success' => true,
            'data' => $kpis,
        ]);
    }

    /**
     * GET /api/v1/reports/expiry
     */
    public function expiryReport(Request $request): JsonResponse
    {
        $companyId = $this->getCompanyId();
        $daysAhead = $request->get('days', 30);
        $warehouseId = $request->get('warehouse_id');

        $expiry = $this->reportService->getExpiryReport($companyId, $daysAhead, $warehouseId);

        return response()->json([
            'success' => true,
            'data' => $expiry,
        ]);
    }

    /**
     * GET /api/v1/reports/supplier-performance
     */
    public function supplierPerformance(Request $request): JsonResponse
    {
        $companyId = $this->getCompanyId();
        $months = $request->get('months', 3);

        $performance = $this->reportService->getSupplierPerformance($companyId, $months);

        return response()->json([
            'success' => true,
            'data' => $performance,
        ]);
    }
}
