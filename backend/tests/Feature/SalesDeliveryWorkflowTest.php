<?php

namespace Tests\Feature;

use App\Models\Company;
use App\Models\Customer;
use App\Models\Item;
use App\Models\ItemCategory;
use App\Models\Supplier;
use App\Models\UnitOfMeasure;
use App\Models\User;
use App\Models\VatRate;
use App\Models\Warehouse;
use App\Services\PricingService;
use App\Services\PurchaseService;
use App\Services\SalesService;
use App\Services\StatusService;
use App\Services\StockService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SalesDeliveryWorkflowTest extends TestCase
{
    use RefreshDatabase;

    public function test_sales_delivery_flow_reserves_and_reduces_stock(): void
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

        $customer = Customer::create([
            'company_id' => $company->id,
            'code' => 'CUST-01',
            'name' => 'Customer One',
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
            'po_number' => 'PO-3001',
            'supplier_id' => $supplier->id,
            'warehouse_id' => $warehouse->id,
            'po_date' => now()->toDateString(),
            'currency_code' => 'BDT',
            'created_by' => $user->id,
        ]);

        $poItem = $purchaseService->addPoLineItem(
            $po,
            $item->id,
            20,
            100,
            15
        );

        $grn = $purchaseService->createGrnFromPo($po, [
            'company_id' => $company->id,
            'grn_number' => 'GRN-3001',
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
            20,
            100
        );

        $salesService = new SalesService(
            new StatusService(),
            new PricingService(),
            new StockService()
        );

        $so = $salesService->createSalesOrder([
            'company_id' => $company->id,
            'so_number' => 'SO-1001',
            'customer_id' => $customer->id,
            'customer_name' => $customer->name,
            'warehouse_id' => $warehouse->id,
            'warehouse_code_snapshot' => $warehouse->code,
            'warehouse_name_snapshot' => $warehouse->name_en,
            'so_date' => now()->toDateString(),
            'currency_code' => 'BDT',
            'created_by' => $user->id,
        ]);

        $soItem = $salesService->addSoLineItem(
            $so,
            $item->id,
            8,
            120,
            15
        );

        $salesService->confirmSalesOrder($so->refresh());

        $deliveryNote = $salesService->createDeliveryNoteFromSo($so->refresh(), [
            'company_id' => $company->id,
            'dn_number' => 'DN-1001',
            'warehouse_id' => $warehouse->id,
            'delivery_date' => now()->toDateString(),
            'delivered_by' => $user->id,
        ]);

        $salesService->packDeliveryNoteItem(
            $deliveryNote,
            $soItem->id,
            $item->id,
            null,
            5
        );

        $balance = \App\Models\StockBalance::where('company_id', $company->id)
            ->where('item_id', $item->id)
            ->where('warehouse_id', $warehouse->id)
            ->first();

        $available = (new StockService())->getAvailableStock(
            $company->id,
            $item->id,
            $warehouse->id
        );

        $this->assertNotNull($balance);
        $this->assertSame(15.0, (float) $balance->quantity_on_hand);
        $this->assertSame(8.0, (float) $balance->quantity_reserved);
        $this->assertSame(7.0, (float) $available);
    }
}
