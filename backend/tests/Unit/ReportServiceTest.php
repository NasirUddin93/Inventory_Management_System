<?php

namespace Tests\Unit;

use Tests\TestCase;
use App\Services\ReportService;
use App\Models\Company;
use App\Models\Item;
use App\Models\Warehouse;
use App\Models\StockBalance;
use App\Models\StockTransaction;
use App\Models\PurchaseOrder;
use App\Models\PurchaseOrderItem;
use App\Models\Supplier;
use Illuminate\Foundation\Testing\RefreshDatabase;

class ReportServiceTest extends TestCase
{
    use RefreshDatabase;

    protected ReportService $reportService;
    protected Company $company;
    protected Warehouse $warehouse;
    protected Item $item;
    protected Supplier $supplier;

    protected function setUp(): void
    {
        parent::setUp();
        $this->reportService = new ReportService();
        
        // Create test data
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

        $this->supplier = Supplier::create([
            'company_id' => $this->company->id,
            'name' => 'Test Supplier',
            'email' => 'supplier@test.com',
            'phone' => '1234567890'
        ]);
    }

    /** @test */
    public function it_gets_stock_summary_by_warehouse()
    {
        // Create stock balance
        StockBalance::create([
            'company_id' => $this->company->id,
            'warehouse_id' => $this->warehouse->id,
            'item_id' => $this->item->id,
            'quantity_on_hand' => 100,
            'quantity_reserved' => 20
        ]);

        $result = $this->reportService->getStockSummaryByWarehouse($this->company->id);

        $this->assertCount(1, $result);
        $this->assertEquals('Test Warehouse', $result[0]->warehouse);
        $this->assertEquals(100, $result[0]->total_quantity);
        $this->assertEquals(20, $result[0]->reserved_quantity);
    }

    /** @test */
    public function it_gets_stock_summary_by_item()
    {
        StockBalance::create([
            'company_id' => $this->company->id,
            'warehouse_id' => $this->warehouse->id,
            'item_id' => $this->item->id,
            'quantity_on_hand' => 50,
            'quantity_reserved' => 10
        ]);

        $result = $this->reportService->getStockSummaryByItem($this->company->id);

        $this->assertCount(1, $result);
        $this->assertEquals('SKU001', $result[0]->sku);
        $this->assertEquals(50, $result[0]->total_quantity);
    }

    /** @test */
    public function it_gets_low_stock_items()
    {
        StockBalance::create([
            'company_id' => $this->company->id,
            'warehouse_id' => $this->warehouse->id,
            'item_id' => $this->item->id,
            'quantity_on_hand' => 5, // Below reorder level of 10
            'quantity_reserved' => 0
        ]);

        $result = $this->reportService->getLowStockItems($this->company->id);

        $this->assertCount(1, $result);
        $this->assertEquals(5, $result[0]->quantity_on_hand);
        $this->assertEquals(5, $result[0]->shortage);
    }

    /** @test */
    public function it_gets_stock_movement()
    {
        StockTransaction::create([
            'company_id' => $this->company->id,
            'item_id' => $this->item->id,
            'warehouse_id' => $this->warehouse->id,
            'transaction_type' => 'IN',
            'quantity' => 100,
            'unit_cost' => 100,
            'transaction_date' => now(),
            'reference_type' => 'GRN',
            'reference_id' => 1
        ]);

        $result = $this->reportService->getStockMovement($this->company->id);

        $this->assertCount(1, $result);
        $this->assertEquals('IN', $result[0]->transaction_type);
        $this->assertEquals(100, $result[0]->quantity);
    }

    /** @test */
    public function it_filters_stock_movement_by_item()
    {
        StockTransaction::create([
            'company_id' => $this->company->id,
            'item_id' => $this->item->id,
            'warehouse_id' => $this->warehouse->id,
            'transaction_type' => 'IN',
            'quantity' => 100,
            'unit_cost' => 100,
            'transaction_date' => now(),
            'reference_type' => 'GRN',
            'reference_id' => 1
        ]);

        $result = $this->reportService->getStockMovement($this->company->id, $this->item->id);

        $this->assertCount(1, $result);
    }

    /** @test */
    public function it_calculates_purchase_analytics()
    {
        $purchaseOrder = PurchaseOrder::create([
            'company_id' => $this->company->id,
            'supplier_id' => $this->supplier->id,
            'po_number' => 'PO001',
            'status' => 'COMPLETED',
            'total_amount' => 1000,
            'created_at' => now()->subDays(10)
        ]);

        PurchaseOrderItem::create([
            'purchase_order_id' => $purchaseOrder->id,
            'item_id' => $this->item->id,
            'quantity' => 10,
            'unit_cost' => 100,
            'line_total' => 1000
        ]);

        $result = $this->reportService->getPurchaseAnalytics($this->company->id);

        $this->assertIsArray($result);
        $this->assertNotEmpty($result);
    }

    /** @test */
    public function it_gets_expiry_report()
    {
        $result = $this->reportService->getExpiryReport($this->company->id, 30);

        $this->assertIsArray($result);
    }

    /** @test */
    public function it_gets_supplier_performance()
    {
        $result = $this->reportService->getSupplierPerformance($this->company->id, 3);

        $this->assertIsArray($result);
    }
}
