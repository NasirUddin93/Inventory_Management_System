<?php

namespace Database\Seeders;

use App\Models\Company;
use App\Models\Supplier;
use App\Models\Warehouse;
use App\Models\Item;
use App\Models\VatRate;
use App\Models\PurchaseOrder;
use App\Models\PurchaseOrderItem;
use Illuminate\Database\Seeder;

class PurchaseOrderSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $company = Company::first() ?? Company::create([
            'code' => 'COMP-001',
            'name' => 'Main Company',
            'short_name' => 'MAIN',
            'is_active' => true,
        ]);

        $warehouse = Warehouse::first() ?? Warehouse::create([
            'company_id' => $company->id,
            'code' => 'WH-001',
            'name' => 'Main Warehouse',
            'is_active' => true,
        ]);

        $suppliers = Supplier::limit(3)->get();
        if ($suppliers->isEmpty()) {
            return;
        }

        $items = Item::limit(10)->get();
        if ($items->isEmpty()) {
            return;
        }

        $vatRate = VatRate::first();
        if (!$vatRate) {
            return;
        }

        // Create 5 sample purchase orders
        $statuses = ['Draft', 'Approved', 'Received', 'Partial', 'Cancelled'];
        
        foreach (range(1, 5) as $i) {
            $supplier = $suppliers->random();
            $totalAmount = 0;

            $po = PurchaseOrder::create([
                'company_id' => $company->id,
                'supplier_id' => $supplier->id,
                'warehouse_id' => $warehouse->id,
                'po_number' => 'PO-2026-' . str_pad($i, 3, '0', STR_PAD_LEFT),
                'po_date' => now()->subDays(rand(1, 30)),
                'expected_delivery_date' => now()->addDays(rand(5, 30)),
                'status' => $statuses[array_rand($statuses)],
                'notes' => 'Sample purchase order #' . $i,
            ]);

            // Add 2-5 items to each PO
            $selectedItems = $items->random(rand(2, 5));
            foreach ($selectedItems as $item) {
                $qty = rand(10, 100);
                $unitPrice = rand(100, 5000);
                $lineTotal = $qty * $unitPrice;
                $totalAmount += $lineTotal;

                PurchaseOrderItem::create([
                    'po_id' => $po->id,
                    'item_id' => $item->id,
                    'quantity_ordered' => $qty,
                    'unit_price' => $unitPrice,
                    'vat_rate_id' => $vatRate->id,
                    'line_total' => $lineTotal,
                    'quantity_received' => rand(0, $qty),
                ]);
            }
        }

        echo "5 Sample Purchase Orders created!\n";
    }
}
