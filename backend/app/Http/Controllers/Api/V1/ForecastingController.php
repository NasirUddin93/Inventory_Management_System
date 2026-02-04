<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Services\ForecastingService;
use App\Traits\HandlesCompanyScope;
use Illuminate\Http\Request;

class ForecastingController extends Controller
{
    use HandlesCompanyScope;

    protected ForecastingService $forecastingService;

    public function __construct(ForecastingService $forecastingService)
    {
        $this->forecastingService = $forecastingService;
        $this->middleware('auth:sanctum');
    }

    /**
     * Get demand forecast for a specific item
     *
     * @param Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function demandForecast(Request $request)
    {
        $request->validate([
            'item_id' => 'required|integer',
            'forecast_days' => 'integer|min:7|max:365|default:30',
            'history_days' => 'integer|min:30|max:365|default:90'
        ]);

        $company_id = $this->getCompanyId();
        $forecast = $this->forecastingService->getDemandForecast(
            $company_id,
            $request->item_id,
            $request->input('forecast_days', 30),
            $request->input('history_days', 90)
        );

        return response()->json([
            'success' => true,
            'data' => $forecast
        ]);
    }

    /**
     * Get forecasts for multiple items
     *
     * @param Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function multiItemForecast(Request $request)
    {
        $request->validate([
            'item_ids' => 'array|nullable',
            'item_ids.*' => 'integer',
            'forecast_days' => 'integer|min:7|max:365|default:30'
        ]);

        $company_id = $this->getCompanyId();
        $forecasts = $this->forecastingService->getMultiItemForecast(
            $company_id,
            $request->input('item_ids', []),
            $request->input('forecast_days', 30)
        );

        return response()->json([
            'success' => true,
            'data' => $forecasts,
            'count' => count($forecasts)
        ]);
    }

    /**
     * Get replenishment recommendations
     *
     * @param Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function replenishmentRecommendation(Request $request)
    {
        $request->validate([
            'item_id' => 'required|integer',
            'current_stock' => 'required|integer|min:0',
            'lead_time_days' => 'integer|min:1|max:60|default:7'
        ]);

        $company_id = $this->getCompanyId();
        $recommendation = $this->forecastingService->getReplenishmentRecommendation(
            $company_id,
            $request->item_id,
            $request->current_stock,
            $request->input('lead_time_days', 7)
        );

        return response()->json([
            'success' => true,
            'data' => $recommendation
        ]);
    }

    /**
     * Get seasonal demand analysis
     *
     * @param Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function seasonalAnalysis(Request $request)
    {
        $request->validate([
            'item_id' => 'required|integer'
        ]);

        $company_id = $this->getCompanyId();
        $analysis = $this->forecastingService->getSeasonalAnalysis($company_id, $request->item_id);

        return response()->json([
            'success' => true,
            'data' => $analysis
        ]);
    }

    /**
     * Get forecasts dashboard summary
     *
     * @param Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function dashboardSummary(Request $request)
    {
        $request->validate([
            'top_items' => 'integer|min:1|max:50|default:10'
        ]);

        $company_id = $this->getCompanyId();
        $topCount = $request->input('top_items', 10);

        // Get top items by sales volume
        $topItems = \DB::table('stock_transactions')
            ->where('company_id', $company_id)
            ->where('transaction_type', 'OUT')
            ->where('transaction_date', '>=', now()->subDays(90))
            ->select('item_id', \DB::raw('SUM(quantity) as total_sold'))
            ->groupBy('item_id')
            ->orderBy('total_sold', 'desc')
            ->limit($topCount)
            ->pluck('item_id')
            ->toArray();

        $forecasts = $this->forecastingService->getMultiItemForecast($company_id, $topItems, 30);

        // Calculate summary metrics
        $totalForecastedDemand = array_sum(array_map(function ($f) {
            return array_sum(array_column($f['forecast'], 'forecasted_demand'));
        }, $forecasts));

        $criticalItems = array_filter($forecasts, fn($f) => $f['trend'] === 'increasing');
        $stableItems = array_filter($forecasts, fn($f) => $f['trend'] === 'stable');
        $decreasingItems = array_filter($forecasts, fn($f) => $f['trend'] === 'decreasing');

        return response()->json([
            'success' => true,
            'data' => [
                'total_forecasted_demand' => $totalForecastedDemand,
                'items_analyzed' => count($forecasts),
                'trend_summary' => [
                    'increasing' => count($criticalItems),
                    'stable' => count($stableItems),
                    'decreasing' => count($decreasingItems)
                ],
                'forecasts' => $forecasts
            ]
        ]);
    }
}
