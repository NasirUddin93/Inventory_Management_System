<?php

namespace Tests\Feature;

use App\Models\Company;
use App\Models\Item;
use App\Models\ItemCategory;
use App\Models\Supplier;
use App\Models\UnitOfMeasure;
use App\Models\User;
use App\Models\VatRate;
use App\Models\Warehouse;
use App\Services\PricingService;
use App\Services\PurchaseService;
use App\Services\StatusService;
use App\Services\StockService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PurchaseWorkflowTest extends TestCase
{
    use RefreshDatabase;

    public function test_purchase_flow_updates_stock_balance(): void
    {
        $company = Company::create([
            'code' => 'C001',
            'name' => 'Test Company',
        ]);

        $user = User::factory()->create();

        $warehouse = Warehouse::create([
            'company_id' => $company->id,
            'code' => 'WH-01',
            'name_en' => 'Main Warehouse',
            'name_bn' => 'প্রধান গুদাম',
            'is_active' => true,
        ]);

        $supplier = Supplier::create([
            'company_id' => $company->id,
            'code' => 'SUP-01',
            'name_en' => 'Supplier One',
            'name_bn' => 'সরবরাহকারী এক',
            'is_active' => true,
        ]);

        $category = ItemCategory::create([
            'company_id' => $company->id,
            'name_en' => 'Category',
            'name_bn' => 'বিভাগ',
            'is_active' => true,
        ]);

        $uom = UnitOfMeasure::create([
            'code' => 'PCS',
            'name_en' => 'Pieces',
            'name_bn' => 'পিস',
            'is_active' => true,
        ]);

        $vatRate = VatRate::create([
            'rate' => 15,
            'rate_name' => 'Standard',
            'is_active' => true,
        ]);

        $item = Item::create([
            'company_id' => $company->id,
            'sku' => 'ITEM-001',
            'name_en' => 'Test Item',
            'name_bn' => 'পরীক্ষা আইটেম',
            'category_id' => $category->id,
            'uom_id' => $uom->id,
            'vat_rate_id' => $vatRate->id,
            'reorder_level' => 0,
            'reorder_qty' => 0,
            'is_batch_enabled' => false,
            'is_expirable' => false,
            'is_active' => true,
            'created_by' => $user->id,
        ]);

        $purchaseService = new PurchaseService(
            new StatusService(),
            new PricingService(),
            new StockService()
        );

        $po = $purchaseService->createPurchaseOrder([
            'company_id' => $company->id,
            'po_number' => 'PO-1001',
            'supplier_id' => $supplier->id,
            'warehouse_id' => $warehouse->id,
            'po_date' => now()->toDateString(),
            'currency_code' => 'BDT',
            'created_by' => $user->id,
        ]);

        $poItem = $purchaseService->addPoLineItem(
            $po,
            $item->id,
            10,
            100,
            15
        );

        $grn = $purchaseService->createGrnFromPo($po, [
            'company_id' => $company->id,
            'grn_number' => 'GRN-1001',
            'warehouse_id' => $warehouse->id,
            'supplier_id' => $supplier->id,
            'received_date' => now()->toDateString(),
            'received_by' => $user->id,
        ]);

        $purchaseService->receiveGrnItem(
            $grn,
            $poItem->id,
            $item->id,
            null,
            10,
            100
        );

        $available = (new StockService())->getAvailableStock(
            $company->id,
            $item->id,
            $warehouse->id
        );

        $balance = \App\Models\StockBalance::where('company_id', $company->id)
            ->where('item_id', $item->id)
            ->where('warehouse_id', $warehouse->id)
            ->first();

        $this->assertNotNull($balance);
        $this->assertSame(10.0, (float) $balance->quantity_on_hand);
        $this->assertSame(0.0, (float) $balance->quantity_reserved);
        $this->assertSame(10.0, (float) $available);
    }
}
