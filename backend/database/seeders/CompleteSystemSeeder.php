<?php

namespace Database\Seeders;

use App\Models\Company;
use App\Models\Item;
use App\Models\ItemCategory;
use App\Models\Warehouse;
use App\Models\Supplier;
use App\Models\Customer;
use App\Models\PurchaseOrder;
use App\Models\PurchaseOrderItem;
use App\Models\SalesOrder;
use App\Models\SalesOrderItem;
use App\Models\GoodsReceiveNote;
use App\Models\GrnItem;
use App\Models\DeliveryNote;
use App\Models\DeliveryNoteItem;
use App\Models\StockBalance;
use App\Models\StockTransfer;
use App\Models\StockTransferItem;
use App\Models\StockAdjustment;
use App\Models\StockAdjustmentItem;
use App\Models\Batch;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CompleteSystemSeeder extends Seeder
{
    private $company;
    private $warehouses = [];
    private $items = [];
    private $suppliers = [];
    private $customers = [];
    private $purchaseOrders = [];
    private $salesOrders = [];

    public function run(): void
    {
        DB::beginTransaction();
        
        try {
            $this->createCompany();
            $this->createWarehouses();
            $this->createCategories();
            $this->createItems();
            $this->createSuppliers();
            $this->createCustomers();
            $this->createPurchaseOrders();
            $this->createGRNs();
            $this->createStockBalances();
            $this->createSalesOrders();
            $this->createDeliveryNotes();
            $this->createStockTransfers();
            $this->createStockAdjustments();
            
            DB::commit();
            
            $this->command->info("\n✅ Complete system seeded successfully!");
            $this->showSummary();
            
        } catch (\Exception $e) {
            DB::rollBack();
            $this->command->error("❌ Seeding failed: " . $e->getMessage());
            throw $e;
        }
    }

    private function createCompany()
    {
        $this->company = Company::firstOrCreate(
            ['code' => 'COMP-001'],
            [
                'name' => 'Acme Corporation',
                'short_name' => 'ACME',
                'is_active' => true
            ]
        );
        $this->command->info("✅ Company created: {$this->company->name}");
    }

    private function createWarehouses()
    {
        $warehouseData = [
            ['code' => 'WH-MAIN', 'name_en' => 'Main Warehouse', 'name_bn' => 'প্রধান গোডাউন', 'location' => 'Dhaka, Bangladesh'],
            ['code' => 'WH-CTG', 'name_en' => 'Chittagong Warehouse', 'name_bn' => 'চট্টগ্রাম গোডাউন', 'location' => 'Chittagong, Bangladesh'],
            ['code' => 'WH-SYL', 'name_en' => 'Sylhet Warehouse', 'name_bn' => 'সিলেট গোডাউন', 'location' => 'Sylhet, Bangladesh'],
        ];

        foreach ($warehouseData as $data) {
            $warehouse = Warehouse::create(array_merge($data, ['company_id' => $this->company->id]));
            $this->warehouses[] = $warehouse;
        }
        $this->command->info("✅ Created " . count($this->warehouses) . " warehouses");
    }

    private function createCategories()
    {
        $categories = [
            ['name_en' => 'Electronics', 'name_bn' => 'ইলেকট্রনিক্স', 'description' => 'Electronic items and gadgets'],
            ['name_en' => 'Office Supplies', 'name_bn' => 'অফিস সরঞ্জাম', 'description' => 'Office stationery and supplies'],
            ['name_en' => 'Furniture', 'name_bn' => 'আসবাবপত্র', 'description' => 'Office furniture'],
            ['name_en' => 'Computer Accessories', 'name_bn' => 'কম্পিউটার আনুষাঙ্গিক', 'description' => 'Computer peripherals'],
            ['name_en' => 'Networking', 'name_bn' => 'নেটওয়ার্কিং', 'description' => 'Network equipment'],
        ];

        foreach ($categories as $catData) {
            ItemCategory::create(array_merge($catData, ['company_id' => $this->company->id]));
        }
        $this->command->info("✅ Created " . count($categories) . " categories");
    }

    private function createItems()
    {
        $itemsData = [
            // Electronics
            ['sku' => 'LAPTOP-001', 'name_en' => 'Dell Latitude 5420', 'name_bn' => 'ডেল ল্যাপটপ', 'category' => 'Electronics', 'base_price' => 75000, 'reorder_level' => 5],
            ['sku' => 'LAPTOP-002', 'name_en' => 'HP ProBook 450', 'name_bn' => 'এইচপি ল্যাপটপ', 'category' => 'Electronics', 'base_price' => 68000, 'reorder_level' => 5],
            ['sku' => 'DESKTOP-001', 'name_en' => 'Desktop PC i5-12400', 'name_bn' => 'ডেস্কটপ কম্পিউটার', 'category' => 'Electronics', 'base_price' => 45000, 'reorder_level' => 10],
            ['sku' => 'MONITOR-001', 'name_en' => 'Dell 24" LED Monitor', 'name_bn' => 'মনিটর', 'category' => 'Electronics', 'base_price' => 15000, 'reorder_level' => 10],
            ['sku' => 'MONITOR-002', 'name_en' => 'LG 27" IPS Monitor', 'name_bn' => 'এলজি মনিটর', 'category' => 'Electronics', 'base_price' => 22000, 'reorder_level' => 8],
            
            // Computer Accessories
            ['sku' => 'MOUSE-001', 'name_en' => 'Logitech Wireless Mouse', 'name_bn' => 'মাউস', 'category' => 'Computer Accessories', 'base_price' => 1200, 'reorder_level' => 50],
            ['sku' => 'KEYBOARD-001', 'name_en' => 'Mechanical Keyboard RGB', 'name_bn' => 'কীবোর্ড', 'category' => 'Computer Accessories', 'base_price' => 3500, 'reorder_level' => 30],
            ['sku' => 'USB-001', 'name_en' => 'USB 3.0 Flash Drive 64GB', 'name_bn' => 'ইউএসবি ড্রাইভ', 'category' => 'Computer Accessories', 'base_price' => 800, 'reorder_level' => 100],
            ['sku' => 'HDD-001', 'name_en' => 'External HDD 2TB', 'name_bn' => 'হার্ড ডিস্ক', 'category' => 'Computer Accessories', 'base_price' => 6500, 'reorder_level' => 20],
            ['sku' => 'WEBCAM-001', 'name_en' => 'HD Webcam 1080p', 'name_bn' => 'ওয়েবক্যাম', 'category' => 'Computer Accessories', 'base_price' => 2500, 'reorder_level' => 15],
            
            // Networking
            ['sku' => 'ROUTER-001', 'name_en' => 'TP-Link WiFi Router', 'name_bn' => 'রাউটার', 'category' => 'Networking', 'base_price' => 2200, 'reorder_level' => 25],
            ['sku' => 'SWITCH-001', 'name_en' => '24-Port Gigabit Switch', 'name_bn' => 'নেটওয়ার্ক স্যুইচ', 'category' => 'Networking', 'base_price' => 8500, 'reorder_level' => 10],
            ['sku' => 'CABLE-001', 'name_en' => 'CAT6 Cable 305m', 'name_bn' => 'নেটওয়ার্ক ক্যাবল', 'category' => 'Networking', 'base_price' => 12000, 'reorder_level' => 5],
            
            // Office Supplies
            ['sku' => 'PAPER-001', 'name_en' => 'A4 Paper (500 sheets)', 'name_bn' => 'এ৪ কাগজ', 'category' => 'Office Supplies', 'base_price' => 350, 'reorder_level' => 100],
            ['sku' => 'PEN-001', 'name_en' => 'Ball Pen (Pack of 10)', 'name_bn' => 'বল কলম', 'category' => 'Office Supplies', 'base_price' => 120, 'reorder_level' => 200],
            ['sku' => 'MARKER-001', 'name_en' => 'Whiteboard Marker Set', 'name_bn' => 'মার্কার', 'category' => 'Office Supplies', 'base_price' => 280, 'reorder_level' => 50],
            ['sku' => 'FOLDER-001', 'name_en' => 'Document Folder', 'name_bn' => 'ফোল্ডার', 'category' => 'Office Supplies', 'base_price' => 45, 'reorder_level' => 150],
            
            // Furniture
            ['sku' => 'DESK-001', 'name_en' => 'Office Desk 120x60cm', 'name_bn' => 'অফিস ডেস্ক', 'category' => 'Furniture', 'base_price' => 8500, 'reorder_level' => 5],
            ['sku' => 'CHAIR-001', 'name_en' => 'Ergonomic Office Chair', 'name_bn' => 'অফিস চেয়ার', 'category' => 'Furniture', 'base_price' => 12000, 'reorder_level' => 10],
            ['sku' => 'CABINET-001', 'name_en' => 'Filing Cabinet 4-Drawer', 'name_bn' => 'ফাইল ক্যাবিনেট', 'category' => 'Furniture', 'base_price' => 15000, 'reorder_level' => 5],
        ];

        foreach ($itemsData as $itemData) {
            $category = ItemCategory::where('name_en', $itemData['category'])
                ->where('company_id', $this->company->id)
                ->first();
            
            $item = Item::create([
                'company_id' => $this->company->id,
                'category_id' => $category->id,
                'sku' => $itemData['sku'],
                'name_en' => $itemData['name_en'],
                'name_bn' => $itemData['name_bn'],
                'description' => 'High quality ' . strtolower($itemData['name_en']),
                'uom_id' => 1, // PCS
                'vat_rate_id' => 1,
                'reorder_level' => $itemData['reorder_level'],
                'is_active' => true,
            ]);
            // Store base price separately for use in PO/SO creation
            $item->base_price = $itemData['base_price'];
            $this->items[] = $item;
        }
        $this->command->info("✅ Created " . count($this->items) . " items");
    }

    private function createSuppliers()
    {
        $suppliersData = [
            ['name_en' => 'Tech World Ltd', 'email' => 'sales@techworld.com', 'phone' => '01712345678', 'contact_person' => 'John Smith'],
            ['name_en' => 'Computer Zone', 'email' => 'info@computerzone.com', 'phone' => '01823456789', 'contact_person' => 'Sarah Ahmed'],
            ['name_en' => 'Office Mart', 'email' => 'orders@officemart.com', 'phone' => '01934567890', 'contact_person' => 'Mike Johnson'],
            ['name_en' => 'Global Electronics', 'email' => 'trade@globalelec.com', 'phone' => '01845678901', 'contact_person' => 'Lisa Wong'],
            ['name_en' => 'Premium Supplies Co', 'email' => 'premium@supplies.com', 'phone' => '01956789012', 'contact_person' => 'David Lee'],
        ];

        $count = 1;
        foreach ($suppliersData as $data) {
            $supplier = Supplier::create([
                'company_id' => $this->company->id,
                'code' => 'SUP-' . str_pad($count++, 3, '0', STR_PAD_LEFT),
                'name_en' => $data['name_en'],
                'name_bn' => $data['name_en'],
                'email' => $data['email'],
                'phone' => $data['phone'],
                'contact_person' => $data['contact_person'],
                'is_active' => true,
            ]);
            $this->suppliers[] = $supplier;
        }
        $this->command->info("✅ Created " . count($this->suppliers) . " suppliers");
    }

    private function createCustomers()
    {
        $customersData = [
            ['name' => 'ABC Corporation', 'email' => 'abc@corp.com', 'phone' => '01712223334'],
            ['name' => 'XYZ Enterprises', 'email' => 'xyz@enterprises.com', 'phone' => '01823334445'],
            ['name' => 'Metro Trading', 'email' => 'metro@trading.com', 'phone' => '01934445556'],
            ['name' => 'Star Solutions', 'email' => 'star@solutions.com', 'phone' => '01845556667'],
            ['name' => 'Digital Services Ltd', 'email' => 'digital@services.com', 'phone' => '01956667778'],
            ['name' => 'Urban Systems', 'email' => 'urban@systems.com', 'phone' => '01767778889'],
            ['name' => 'Modern Tech Hub', 'email' => 'modern@techhub.com', 'phone' => '01878889990'],
        ];

        $count = 1;
        foreach ($customersData as $data) {
            $customer = Customer::create([
                'company_id' => $this->company->id,
                'code' => 'CUST-' . str_pad($count++, 3, '0', STR_PAD_LEFT),
                'name' => $data['name'],
                'email' => $data['email'],
                'phone' => $data['phone'],
                'address' => 'Dhaka, Bangladesh',
                'is_active' => true,
            ]);
            $this->customers[] = $customer;
        }
        $this->command->info("✅ Created " . count($this->customers) . " customers");
    }

    private function createPurchaseOrders()
    {
        $poCount = 1;
        
        // Create 8 purchase orders with various statuses
        $poData = [
            ['supplier_idx' => 0, 'status' => 'DRAFT', 'items' => [0, 3, 5]],
            ['supplier_idx' => 1, 'status' => 'APPROVED', 'items' => [1, 6, 7, 8]],
            ['supplier_idx' => 2, 'status' => 'APPROVED', 'items' => [13, 14, 15]],
            ['supplier_idx' => 3, 'status' => 'DRAFT', 'items' => [10, 11]],
            ['supplier_idx' => 0, 'status' => 'APPROVED', 'items' => [2, 4, 9]],
            ['supplier_idx' => 4, 'status' => 'APPROVED', 'items' => [17, 18, 19]],
            ['supplier_idx' => 1, 'status' => 'DRAFT', 'items' => [12]],
            ['supplier_idx' => 2, 'status' => 'APPROVED', 'items' => [16]],
        ];

        foreach ($poData as $data) {
            $supplier = $this->suppliers[$data['supplier_idx']];
            $po = PurchaseOrder::create([
                'company_id' => $this->company->id,
                'po_number' => 'PO-' . date('Y') . '-' . str_pad($poCount++, 4, '0', STR_PAD_LEFT),
                'supplier_id' => $supplier->id,
                'warehouse_id' => $this->warehouses[0]->id,
                'po_date' => now()->subDays(rand(10, 30)),
                'status' => $data['status'],
                'notes' => 'Purchase order for ' . $supplier->name_en,
            ]);

            foreach ($data['items'] as $itemIdx) {
                $item = $this->items[$itemIdx];
                $quantity = rand(5, 25);
                $unitPrice = $item->base_price * 0.8; // Supplier price 20% lower
                $vatRate = 15.00; // 15% VAT
                $vatAmount = ($quantity * $unitPrice) * ($vatRate / 100);
                $lineTotal = ($quantity * $unitPrice) + $vatAmount;

                PurchaseOrderItem::create([
                    'po_id' => $po->id,
                    'item_id' => $item->id,
                    'quantity_ordered' => $quantity,
                    'unit_price' => $unitPrice,
                    'vat_rate_id' => 1,
                    'vat_rate_snapshot' => $vatRate,
                    'vat_amount' => $vatAmount,
                    'line_total' => $lineTotal,
                ]);
            }

            $this->purchaseOrders[] = $po;
        }
        
        $this->command->info("✅ Created " . count($this->purchaseOrders) . " purchase orders");
    }

    private function createGRNs()
    {
        // Create GRNs for approved POs
        $approvedPOs = array_filter($this->purchaseOrders, fn($po) => $po->status == 'APPROVED');
        
        $grnCount = 1;
        foreach (array_slice($approvedPOs, 0, 4) as $po) {
            $grn = GoodsReceiveNote::create([
                'company_id' => $this->company->id,
                'grn_number' => 'GRN-' . date('Y') . '-' . str_pad($grnCount++, 4, '0', STR_PAD_LEFT),
                'po_id' => $po->id,
                'warehouse_id' => $this->warehouses[0]->id,
                'supplier_id' => $po->supplier_id,
                'received_date' => now()->subDays(rand(1, 15)),
                'status' => 'RECEIVED',
                'notes' => 'Goods received for ' . $po->po_number,
            ]);

            // Receive all items from PO
            foreach ($po->items as $poItem) {
                GrnItem::create([
                    'grn_id' => $grn->id,
                    'po_item_id' => $poItem->id,
                    'item_id' => $poItem->item_id,
                    'quantity_received' => $poItem->quantity_ordered, // Full receipt
                    'unit_cost' => $poItem->unit_price,
                ]);
            }
        }
        
        $this->command->info("✅ Created GRNs for approved POs");
    }

    private function createStockBalances()
    {
        // Create stock balances for received items
        $receivedItems = GrnItem::with('item')->get()->groupBy('item_id');
        
        foreach ($receivedItems as $itemId => $grnItems) {
            $totalQty = $grnItems->sum('quantity_received');

            StockBalance::create([
                'company_id' => $this->company->id,
                'warehouse_id' => $this->warehouses[0]->id,
                'item_id' => $itemId,
                'quantity_on_hand' => $totalQty,
                'quantity_reserved' => 0,
            ]);
        }
        
        $this->command->info("✅ Created stock balances for received items");
    }

    private function createSalesOrders()
    {
        $soCount = 1;
        
        // Create 6 sales orders
        $soData = [
            ['customer_idx' => 0, 'status' => 'DRAFT', 'item_indices' => [0, 5]],
            ['customer_idx' => 1, 'status' => 'CONFIRMED', 'item_indices' => [1, 6, 7]],
            ['customer_idx' => 2, 'status' => 'CONFIRMED', 'item_indices' => [13, 14]],
            ['customer_idx' => 3, 'status' => 'DRAFT', 'item_indices' => [3]],
            ['customer_idx' => 4, 'status' => 'CONFIRMED', 'item_indices' => [2, 4]],
            ['customer_idx' => 5, 'status' => 'CONFIRMED', 'item_indices' => [10]],
        ];

        foreach ($soData as $data) {
            $customer = $this->customers[$data['customer_idx']];
            $warehouse = $this->warehouses[0];
            $so = SalesOrder::create([
                'company_id' => $this->company->id,
                'so_number' => 'SO-' . date('Y') . '-' . str_pad($soCount++, 4, '0', STR_PAD_LEFT),
                'customer_id' => $customer->id,
                'customer_name' => $customer->name,
                'warehouse_id' => $warehouse->id,
                'warehouse_code_snapshot' => $warehouse->code,
                'warehouse_name_snapshot' => $warehouse->name_en,
                'so_date' => now()->subDays(rand(1, 20)),
                'status' => $data['status'],
                'notes' => 'Sales order for ' . $customer->name,
            ]);

            foreach ($data['item_indices'] as $itemIdx) {
                $item = $this->items[$itemIdx];
                $quantity = rand(2, 10);
                $vatRate = 15.00; // 15% VAT
                $unitPrice = $item->base_price;
                $vatAmount = ($quantity * $unitPrice) * ($vatRate / 100);
                $lineTotal = ($quantity * $unitPrice) + $vatAmount;

                SalesOrderItem::create([
                    'so_id' => $so->id,
                    'item_id' => $item->id,
                    'quantity_ordered' => $quantity,
                    'unit_price' => $item->base_price,
                    'vat_rate_id' => 1,
                    'vat_rate_snapshot' => $vatRate,
                    'vat_amount' => $vatAmount,
                    'line_total' => $lineTotal,
                ]);
            }

            $this->salesOrders[] = $so;
        }
        
        $this->command->info("✅ Created " . count($this->salesOrders) . " sales orders");
    }

    private function createDeliveryNotes()
    {
        // Create delivery notes for confirmed SOs
        $confirmedSOs = array_filter($this->salesOrders, fn($so) => $so->status == 'CONFIRMED');
        
        $dnCount = 1;
        foreach (array_slice($confirmedSOs, 0, 3) as $so) {
            $dn = DeliveryNote::create([
                'company_id' => $this->company->id,
                'dn_number' => 'DN-' . date('Y') . '-' . str_pad($dnCount++, 4, '0', STR_PAD_LEFT),
                'so_id' => $so->id,
                'warehouse_id' => $so->warehouse_id,
                'customer_id' => $so->customer_id,
                'delivery_date' => now()->subDays(rand(1, 10)),
                'status' => 'PACKED',
                'notes' => 'Delivery for ' . $so->so_number,
            ]);

            foreach ($so->items as $soItem) {
                DeliveryNoteItem::create([
                    'dn_id' => $dn->id,
                    'so_item_id' => $soItem->id,
                    'item_id' => $soItem->item_id,
                    'quantity_ordered' => $soItem->quantity_ordered,
                    'quantity_delivered' => $soItem->quantity_ordered,
                ]);
            }
        }
        
        $this->command->info("✅ Created delivery notes");
    }

    private function createStockTransfers()
    {
        // Transfer some stock to other warehouses
        if (count($this->warehouses) < 2) return;

        $stCount = 1;
        $stockBalances = StockBalance::where('warehouse_id', $this->warehouses[0]->id)
            ->where('quantity_on_hand', '>', 5)
            ->take(3)
            ->get();

        foreach ($stockBalances as $stock) {
            $st = StockTransfer::create([
                'company_id' => $this->company->id,
                'transfer_number' => 'ST-' . date('Y') . '-' . str_pad($stCount++, 4, '0', STR_PAD_LEFT),
                'from_warehouse_id' => $this->warehouses[0]->id,
                'to_warehouse_id' => $this->warehouses[1]->id,
                'transfer_date' => now()->subDays(rand(1, 5)),
                'status' => 'SHIPPED',
                'notes' => 'Stock transfer to branch',
            ]);

            $transferQty = min(5, floor($stock->quantity_on_hand / 2));
            
            StockTransferItem::create([
                'transfer_id' => $st->id,
                'item_id' => $stock->item_id,
                'quantity_transferred' => $transferQty,
            ]);
        }
        
        $this->command->info("✅ Created stock transfers");
    }

    private function createStockAdjustments()
    {
        // Create a couple of stock adjustments
        $stockBalances = StockBalance::where('warehouse_id', $this->warehouses[0]->id)
            ->take(2)
            ->get();

        $saCount = 1;
        foreach ($stockBalances as $stock) {
            $variance = rand(-2, 2);
            $sa = StockAdjustment::create([
                'company_id' => $this->company->id,
                'adjustment_number' => 'SA-' . date('Y') . '-' . str_pad($saCount++, 4, '0', STR_PAD_LEFT),
                'warehouse_id' => $stock->warehouse_id,
                'adjustment_date' => now()->subDays(rand(1, 3)),
                'adjustment_type' => 'VARIANCE',
                'reason_notes' => 'Physical count adjustment',
                'status' => 'APPROVED',
            ]);

            StockAdjustmentItem::create([
                'adjustment_id' => $sa->id,
                'item_id' => $stock->item_id,
                'quantity_adjusted' => abs($variance),
            ]);
        }
        
        $this->command->info("✅ Created stock adjustments");
    }

    private function showSummary()
    {
        $this->command->info("\n📊 DATABASE SEEDING SUMMARY:");
        $this->command->info("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
        $this->command->table(
            ['Entity', 'Count'],
            [
                ['Warehouses', count($this->warehouses)],
                ['Item Categories', ItemCategory::count()],
                ['Items', count($this->items)],
                ['Suppliers', count($this->suppliers)],
                ['Customers', count($this->customers)],
                ['Purchase Orders', count($this->purchaseOrders)],
                ['Goods Receive Notes', GoodsReceiveNote::count()],
                ['Stock Balances', StockBalance::count()],
                ['Sales Orders', count($this->salesOrders)],
                ['Delivery Notes', DeliveryNote::count()],
                ['Stock Transfers', StockTransfer::count()],
                ['Stock Adjustments', StockAdjustment::count()],
            ]
        );
        $this->command->info("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
    }
}
