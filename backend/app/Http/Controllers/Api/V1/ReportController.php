<?php

namespace App\Http\Controllers\Api\V1;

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

    public function stockSummary(): JsonResponse
    {
        return response()->json(['message' => 'Stock summary report']);
    }

    public function stockMovement(): JsonResponse
    {
        return response()->json(['message' => 'Stock movement report']);
    }

    public function vatSummary(): JsonResponse
    {
        return response()->json(['message' => 'VAT summary report']);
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
