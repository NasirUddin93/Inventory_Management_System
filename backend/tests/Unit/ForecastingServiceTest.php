<?php

namespace Tests\Unit;

use Tests\TestCase;
use App\Services\ForecastingService;
use App\Models\Company;
use App\Models\Item;
use App\Models\Warehouse;
use App\Models\StockTransaction;
use Illuminate\Foundation\Testing\RefreshDatabase;

class ForecastingServiceTest extends TestCase
{
    use RefreshDatabase;

    protected ForecastingService $forecastingService;
    protected Company $company;
    protected Warehouse $warehouse;
    protected Item $item;

    protected function setUp(): void
    {
        parent::setUp();
        $this->forecastingService = new ForecastingService();

        $this->company = Company::create([
            'name' => 'Test Company',
            'registration_number' => 'TC001',
            'vat_number' => 'VAT001'
        ]);

        $this->warehouse = Warehouse::create([
            'company_id' => $this->company->id,
            'name_en' => 'Test Warehouse',
            'name_bn' => 'টেস্ট গুদাম',
            'location' => 'Test Location'
        ]);

        $this->item = Item::create([
            'company_id' => $this->company->id,
            'sku' => 'SKU001',
            'name_en' => 'Test Item',
            'name_bn' => 'টেস্ট আইটেম',
            'category_id' => 1,
            'unit_price' => 100,
            'reorder_level' => 10
        ]);
    }

    /** @test */
    public function it_generates_demand_forecast()
    {
        // Create historical sales data
        for ($i = 1; $i <= 30; $i++) {
            StockTransaction::create([
                'company_id' => $this->company->id,
                'item_id' => $this->item->id,
                'warehouse_id' => $this->warehouse->id,
                'transaction_type' => 'OUT',
                'quantity' => 10 + rand(0, 5),
                'unit_cost' => 100,
                'transaction_date' => now()->subDays($i),
                'reference_type' => 'SO',
                'reference_id' => 1
            ]);
        }

        $result = $this->forecastingService->getDemandForecast(
            $this->company->id,
            $this->item->id,
            30
        );

        $this->assertIsArray($result);
        $this->assertArrayHasKey('average_daily_demand', $result);
        $this->assertArrayHasKey('forecast', $result);
        $this->assertArrayHasKey('trend', $result);
        $this->assertArrayHasKey('confidence', $result);
        $this->assertCount(30, $result['forecast']);
        $this->assertGreaterThan(0, $result['average_daily_demand']);
    }

    /** @test */
    public function it_handles_empty_forecast_data()
    {
        $result = $this->forecastingService->getDemandForecast(
            $this->company->id,
            $this->item->id,
            30
        );

        $this->assertIsArray($result);
        $this->assertEquals(0, $result['average_daily_demand']);
        $this->assertEquals(0, $result['confidence']);
    }

    /** @test */
    public function it_gets_multi_item_forecast()
    {
        $item2 = Item::create([
            'company_id' => $this->company->id,
            'sku' => 'SKU002',
            'name_en' => 'Test Item 2',
            'name_bn' => 'টেস্ট আইটেম 2',
            'category_id' => 1,
            'unit_price' => 200
        ]);

        // Create data for both items
        for ($i = 1; $i <= 20; $i++) {
            StockTransaction::create([
                'company_id' => $this->company->id,
                'item_id' => $this->item->id,
                'warehouse_id' => $this->warehouse->id,
                'transaction_type' => 'OUT',
                'quantity' => 10,
                'unit_cost' => 100,
                'transaction_date' => now()->subDays($i),
                'reference_type' => 'SO',
                'reference_id' => 1
            ]);

            StockTransaction::create([
                'company_id' => $this->company->id,
                'item_id' => $item2->id,
                'warehouse_id' => $this->warehouse->id,
                'transaction_type' => 'OUT',
                'quantity' => 20,
                'unit_cost' => 200,
                'transaction_date' => now()->subDays($i),
                'reference_type' => 'SO',
                'reference_id' => 1
            ]);
        }

        $result = $this->forecastingService->getMultiItemForecast(
            $this->company->id,
            [$this->item->id, $item2->id],
            30
        );

        $this->assertCount(2, $result);
        $this->assertEquals($this->item->id, $result[0]['item_id']);
        $this->assertEquals($item2->id, $result[1]['item_id']);
    }

    /** @test */
    public function it_calculates_replenishment_recommendation()
    {
        // Create sales data
        for ($i = 1; $i <= 20; $i++) {
            StockTransaction::create([
                'company_id' => $this->company->id,
                'item_id' => $this->item->id,
                'warehouse_id' => $this->warehouse->id,
                'transaction_type' => 'OUT',
                'quantity' => 10,
                'unit_cost' => 100,
                'transaction_date' => now()->subDays($i),
                'reference_type' => 'SO',
                'reference_id' => 1
            ]);
        }

        $result = $this->forecastingService->getReplenishmentRecommendation(
            $this->company->id,
            $this->item->id,
            50, // current stock
            7   // lead time
        );

        $this->assertIsArray($result);
        $this->assertArrayHasKey('recommended_order_quantity', $result);
        $this->assertArrayHasKey('urgency', $result);
        $this->assertArrayHasKey('recommendation', $result);
        $this->assertArrayHasKey('lead_time_demand', $result);
        $this->assertArrayHasKey('safety_stock', $result);
    }

    /** @test */
    public function it_identifies_critical_urgency()
    {
        // Create high sales volume
        for ($i = 1; $i <= 20; $i++) {
            StockTransaction::create([
                'company_id' => $this->company->id,
                'item_id' => $this->item->id,
                'warehouse_id' => $this->warehouse->id,
                'transaction_type' => 'OUT',
                'quantity' => 50,
                'unit_cost' => 100,
                'transaction_date' => now()->subDays($i),
                'reference_type' => 'SO',
                'reference_id' => 1
            ]);
        }

        $result = $this->forecastingService->getReplenishmentRecommendation(
            $this->company->id,
            $this->item->id,
            5, // very low stock
            7
        );

        $this->assertEquals('CRITICAL', $result['urgency']);
    }

    /** @test */
    public function it_analyzes_seasonal_patterns()
    {
        // Create seasonal data
        $months = [1, 1, 1, 2, 2, 2, 12, 12, 12]; // High in Jan and Dec
        foreach ($months as $idx => $month) {
            StockTransaction::create([
                'company_id' => $this->company->id,
                'item_id' => $this->item->id,
                'warehouse_id' => $this->warehouse->id,
                'transaction_type' => 'OUT',
                'quantity' => 100,
                'unit_cost' => 100,
                'transaction_date' => now()->subMonths(12 - $month),
                'reference_type' => 'SO',
                'reference_id' => 1
            ]);
        }

        $result = $this->forecastingService->getSeasonalAnalysis(
            $this->company->id,
            $this->item->id
        );

        $this->assertIsArray($result);
        $this->assertArrayHasKey('seasonal_index', $result);
        $this->assertArrayHasKey('peak_months', $result);
        $this->assertArrayHasKey('low_months', $result);
    }

    /** @test */
    public function it_respects_company_isolation()
    {
        $company2 = Company::create([
            'name' => 'Another Company',
            'registration_number' => 'AC001',
            'vat_number' => 'VAT002'
        ]);

        // Create data for company 1
        for ($i = 1; $i <= 20; $i++) {
            StockTransaction::create([
                'company_id' => $this->company->id,
                'item_id' => $this->item->id,
                'warehouse_id' => $this->warehouse->id,
                'transaction_type' => 'OUT',
                'quantity' => 10,
                'unit_cost' => 100,
                'transaction_date' => now()->subDays($i),
                'reference_type' => 'SO',
                'reference_id' => 1
            ]);
        }

        // Create high volume data for company 2
        for ($i = 1; $i <= 20; $i++) {
            StockTransaction::create([
                'company_id' => $company2->id,
                'item_id' => $this->item->id,
                'warehouse_id' => $this->warehouse->id,
                'transaction_type' => 'OUT',
                'quantity' => 1000,
                'unit_cost' => 100,
                'transaction_date' => now()->subDays($i),
                'reference_type' => 'SO',
                'reference_id' => 1
            ]);
        }

        $result1 = $this->forecastingService->getDemandForecast($this->company->id, $this->item->id);
        $result2 = $this->forecastingService->getDemandForecast($company2->id, $this->item->id);

        // Company 1 should have low demand average
        $this->assertLessThan($result2['average_daily_demand'], $result1['average_daily_demand'] + 100);
    }

    /** @test */
    public function it_detects_increasing_trend()
    {
        // Create increasing demand pattern
        for ($i = 1; $i <= 30; $i++) {
            StockTransaction::create([
                'company_id' => $this->company->id,
                'item_id' => $this->item->id,
                'warehouse_id' => $this->warehouse->id,
                'transaction_type' => 'OUT',
                'quantity' => 5 + $i, // Increasing over time
                'unit_cost' => 100,
                'transaction_date' => now()->subDays($i),
                'reference_type' => 'SO',
                'reference_id' => 1
            ]);
        }

        $result = $this->forecastingService->getDemandForecast(
            $this->company->id,
            $this->item->id,
            30
        );

        $this->assertEquals('increasing', $result['trend']);
    }
}
