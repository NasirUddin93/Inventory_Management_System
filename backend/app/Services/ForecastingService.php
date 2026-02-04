<?php

namespace App\Services;

use App\Models\StockTransaction;
use App\Models\Item;
use App\Models\PurchaseOrder;
use App\Models\SalesOrder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class ForecastingService
{
    /**
     * Calculate demand forecast based on historical sales data
     * Uses moving average and trend analysis
     *
     * @param int $company_id
     * @param int $item_id
     * @param int $forecastDays Forecast period in days (default 30)
     * @param int $historyDays Historical data to analyze (default 90)
     * @return array
     */
    public function getDemandForecast($company_id, $item_id, $forecastDays = 30, $historyDays = 90)
    {
        $startDate = now()->subDays($historyDays);
        $endDate = now();

        // Get historical sales data
        $historicalData = StockTransaction::where('company_id', $company_id)
            ->where('item_id', $item_id)
            ->where('transaction_type', 'OUT')
            ->where('transaction_date', '>=', $startDate)
            ->where('transaction_date', '<=', $endDate)
            ->select(DB::raw('DATE(transaction_date) as date'), DB::raw('SUM(quantity) as daily_demand'))
            ->groupBy('date')
            ->orderBy('date', 'asc')
            ->get()
            ->toArray();

        // If no data, return zero forecast
        if (empty($historicalData)) {
            return [
                'item_id' => $item_id,
                'forecast_days' => $forecastDays,
                'average_daily_demand' => 0,
                'trend' => 'stable',
                'confidence' => 0,
                'forecast' => []
            ];
        }

        // Calculate statistics
        $demands = array_column($historicalData, 'daily_demand');
        $avgDemand = array_sum($demands) / count($demands);
        $stdDev = $this->calculateStandardDeviation($demands);

        // Calculate trend (linear regression)
        $trend = $this->calculateTrend($demands);

        // Generate forecast
        $forecast = [];
        for ($i = 1; $i <= $forecastDays; $i++) {
            $forecastDate = now()->addDays($i);
            $forecastValue = $avgDemand + ($trend * $i);
            $forecastValue = max(0, round($forecastValue)); // Ensure non-negative

            $forecast[] = [
                'date' => $forecastDate->format('Y-m-d'),
                'forecasted_demand' => (int) $forecastValue,
                'confidence_interval_low' => max(0, round($forecastValue - $stdDev)),
                'confidence_interval_high' => round($forecastValue + $stdDev)
            ];
        }

        return [
            'item_id' => $item_id,
            'forecast_days' => $forecastDays,
            'history_days' => $historyDays,
            'average_daily_demand' => round($avgDemand, 2),
            'standard_deviation' => round($stdDev, 2),
            'trend' => $trend > 0.1 ? 'increasing' : ($trend < -0.1 ? 'decreasing' : 'stable'),
            'trend_value' => round($trend, 4),
            'confidence' => $this->calculateConfidence($stdDev, $avgDemand),
            'forecast' => $forecast
        ];
    }

    /**
     * Get demand forecast for multiple items
     *
     * @param int $company_id
     * @param array $itemIds
     * @param int $forecastDays
     * @return array
     */
    public function getMultiItemForecast($company_id, $itemIds = [], $forecastDays = 30)
    {
        // If no items specified, get all items for company
        if (empty($itemIds)) {
            $itemIds = Item::where('company_id', $company_id)
                ->pluck('id')
                ->toArray();
        }

        $forecasts = [];
        foreach ($itemIds as $itemId) {
            $forecasts[] = $this->getDemandForecast($company_id, $itemId, $forecastDays);
        }

        return $forecasts;
    }

    /**
     * Get replenishment recommendations based on forecast
     *
     * @param int $company_id
     * @param int $item_id
     * @param int $current_stock
     * @param int $lead_time_days
     * @return array
     */
    public function getReplenishmentRecommendation($company_id, $item_id, $current_stock, $lead_time_days = 7)
    {
        $forecast = $this->getDemandForecast($company_id, $item_id, $lead_time_days + 30);

        // Calculate demand during lead time + safety stock period
        $leadTimeDemand = array_sum(array_slice(
            array_column($forecast['forecast'], 'forecasted_demand'),
            0,
            $lead_time_days
        ));

        // Calculate future demand (next 30 days)
        $futureDemand = array_sum(array_slice(
            array_column($forecast['forecast'], 'forecasted_demand'),
            $lead_time_days,
            30
        ));

        // Safety stock = standard deviation * service level factor (1.65 for 95% service level)
        $safetyStock = ceil($forecast['standard_deviation'] * 1.65);

        $recommendedOrder = max(0, $leadTimeDemand + $safetyStock - $current_stock);

        return [
            'item_id' => $item_id,
            'current_stock' => $current_stock,
            'lead_time_days' => $lead_time_days,
            'lead_time_demand' => $leadTimeDemand,
            'future_demand_30days' => $futureDemand,
            'safety_stock' => $safetyStock,
            'recommended_order_quantity' => (int) $recommendedOrder,
            'recommendation' => $this->generateRecommendationMessage(
                $recommendedOrder,
                $current_stock,
                $leadTimeDemand,
                $safetyStock
            ),
            'urgency' => $this->calculateUrgency($current_stock, $leadTimeDemand, $safetyStock)
        ];
    }

    /**
     * Analyze seasonal demand patterns
     *
     * @param int $company_id
     * @param int $item_id
     * @return array
     */
    public function getSeasonalAnalysis($company_id, $item_id)
    {
        $data = StockTransaction::where('company_id', $company_id)
            ->where('item_id', $item_id)
            ->where('transaction_type', 'OUT')
            ->where('transaction_date', '>=', now()->subDays(365))
            ->select(
                DB::raw('MONTH(transaction_date) as month'),
                DB::raw('SUM(quantity) as monthly_demand')
            )
            ->groupBy('month')
            ->get()
            ->toArray();

        if (empty($data)) {
            return ['seasonal_index' => []];
        }

        // Calculate average monthly demand
        $avgMonthly = array_sum(array_column($data, 'monthly_demand')) / 12;

        // Calculate seasonal indices
        $seasonalIndex = [];
        for ($month = 1; $month <= 12; $month++) {
            $monthData = array_filter($data, fn($d) => $d['month'] == $month);
            $monthDemand = !empty($monthData) ? array_values($monthData)[0]['monthly_demand'] : 0;
            $seasonalIndex[$month] = round(($monthDemand / $avgMonthly) * 100, 2);
        }

        return [
            'seasonal_index' => $seasonalIndex,
            'peak_months' => array_keys(array_filter($seasonalIndex, fn($idx) => $idx > 120)),
            'low_months' => array_keys(array_filter($seasonalIndex, fn($idx) => $idx < 80)),
            'average_monthly_demand' => round($avgMonthly, 2)
        ];
    }

    /**
     * Calculate standard deviation
     */
    private function calculateStandardDeviation($values)
    {
        if (empty($values)) {
            return 0;
        }

        $mean = array_sum($values) / count($values);
        $squareDiffs = array_map(fn($val) => pow($val - $mean, 2), $values);
        $variance = array_sum($squareDiffs) / count($squareDiffs);

        return sqrt($variance);
    }

    /**
     * Calculate linear regression trend
     */
    private function calculateTrend($values)
    {
        $n = count($values);
        if ($n < 2) {
            return 0;
        }

        // Simple linear regression
        $sumX = $sumY = $sumXY = $sumX2 = 0;

        for ($i = 0; $i < $n; $i++) {
            $sumX += $i;
            $sumY += $values[$i];
            $sumXY += $i * $values[$i];
            $sumX2 += $i * $i;
        }

        $denominator = ($n * $sumX2) - ($sumX * $sumX);
        if ($denominator == 0) {
            return 0;
        }

        $slope = (($n * $sumXY) - ($sumX * $sumY)) / $denominator;

        return $slope / ($n > 0 ? $n : 1);
    }

    /**
     * Calculate forecast confidence level (0-100)
     */
    private function calculateConfidence($stdDev, $avgDemand)
    {
        if ($avgDemand == 0) {
            return 0;
        }

        $coefficientOfVariation = $stdDev / $avgDemand;

        // Lower CV = higher confidence
        if ($coefficientOfVariation < 0.3) {
            return 95;
        } elseif ($coefficientOfVariation < 0.5) {
            return 85;
        } elseif ($coefficientOfVariation < 0.7) {
            return 75;
        } else {
            return 60;
        }
    }

    /**
     * Generate recommendation message
     */
    private function generateRecommendationMessage($recommendedOrder, $currentStock, $leadTimeDemand, $safetyStock)
    {
        if ($recommendedOrder <= 0) {
            return 'Current stock is sufficient for forecasted demand period';
        }

        if ($recommendedOrder > $leadTimeDemand * 2) {
            return "High priority: Order $recommendedOrder units immediately (lead time demand: $leadTimeDemand + safety stock: $safetyStock)";
        }

        if ($recommendedOrder > $leadTimeDemand) {
            return "Moderate priority: Order $recommendedOrder units soon (includes safety buffer)";
        }

        return "Low priority: Order $recommendedOrder units when convenient";
    }

    /**
     * Calculate urgency level
     */
    private function calculateUrgency($currentStock, $leadTimeDemand, $safetyStock)
    {
        $requiredStock = $leadTimeDemand + $safetyStock;

        if ($currentStock < $safetyStock) {
            return 'CRITICAL';
        }

        if ($currentStock < $requiredStock) {
            return 'HIGH';
        }

        if ($currentStock < $requiredStock * 1.5) {
            return 'MEDIUM';
        }

        return 'LOW';
    }
}
