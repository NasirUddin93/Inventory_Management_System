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
use App\Services\TransferService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TransferWorkflowTest extends TestCase
{
    use RefreshDatabase;

    public function test_transfer_flow_moves_stock_between_warehouses(): void
    {
        $company = Company::create([
            'code' => 'C001',
            'name' => 'Test Company',
        ]);

        $user = User::factory()->create();

        $warehouseA = Warehouse::create([
            'company_id' => $company->id,
            'code' => 'WH-A',
            'name_en' => 'Warehouse A',
            'name_bn' => 'গুদাম এ',
            'is_active' => true,
        ]);

        $warehouseB = Warehouse::create([
            'company_id' => $company->id,
            'code' => 'WH-B',
            'name_en' => 'Warehouse B',
            'name_bn' => 'গুদাম বি',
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
            'po_number' => 'PO-2001',
            'supplier_id' => $supplier->id,
            'warehouse_id' => $warehouseA->id,
            'po_date' => now()->toDateString(),
            'currency_code' => 'BDT',
            'created_by' => $user->id,
        ]);

        $poItem = $purchaseService->addPoLineItem(
            $po,
            $item->id,
            20,
            50,
            15
        );

        $grn = $purchaseService->createGrnFromPo($po, [
            'company_id' => $company->id,
            'grn_number' => 'GRN-2001',
            'warehouse_id' => $warehouseA->id,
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
            50
        );

        $transferService = new TransferService(
            new StatusService(),
            new StockService()
        );

        $transfer = $transferService->createTransfer([
            'company_id' => $company->id,
            'transfer_number' => 'TR-1001',
            'from_warehouse_id' => $warehouseA->id,
            'to_warehouse_id' => $warehouseB->id,
            'transfer_date' => now()->toDateString(),
            'status' => 'draft',
            'created_by' => $user->id,
        ]);

        $transferService->addTransferItem(
            $transfer,
            $item->id,
            null,
            5
        );

        $transferService->shipTransfer($transfer->refresh());
        $transferService->receiveTransfer($transfer->refresh(), [
            $item->id => 5,
        ]);

        $stockService = new StockService();

        $sourceAvailable = $stockService->getAvailableStock(
            $company->id,
            $item->id,
            $warehouseA->id
        );

        $destAvailable = $stockService->getAvailableStock(
            $company->id,
            $item->id,
            $warehouseB->id
        );

        $sourceBalance = \App\Models\StockBalance::where('company_id', $company->id)
            ->where('item_id', $item->id)
            ->where('warehouse_id', $warehouseA->id)
            ->first();

        $destBalance = \App\Models\StockBalance::where('company_id', $company->id)
            ->where('item_id', $item->id)
            ->where('warehouse_id', $warehouseB->id)
            ->first();

        $this->assertNotNull($sourceBalance);
        $this->assertNotNull($destBalance);
        $this->assertSame(15.0, (float) $sourceBalance->quantity_on_hand);
        $this->assertSame(5.0, (float) $destBalance->quantity_on_hand);
        $this->assertSame(10.0, (float) $sourceAvailable);
        $this->assertSame(5.0, (float) $destAvailable);
    }
}
