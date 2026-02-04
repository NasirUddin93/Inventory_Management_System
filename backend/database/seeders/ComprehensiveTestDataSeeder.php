<?php

namespace Database\Seeders;

use App\Models\Company;
use App\Models\Supplier;
use App\Models\Customer;
use App\Models\Item;
use App\Models\ItemCategory;
use App\Models\PurchaseOrder;
use App\Models\PurchaseOrderItem;
use App\Models\SalesOrder;
use App\Models\SalesOrderItem;
use Illuminate\Database\Seeder;

class ComprehensiveTestDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $company = Company::firstOrCreate(
            ['code' => 'COMP-001'],
            ['name' => 'Main Company', 'short_name' => 'MAIN', 'is_active' => true]
        );

        // Create suppliers (8)
        $suppliers = [
            ['name_en' => 'Tech Supplies Ltd', 'name_bn' => 'টেক সাপ্লাইজ', 'contact_person' => 'John Smith', 'email' => 'contact@techsupplies.com', 'phone' => '01712345678'],
            ['name_en' => 'Office Plus', 'name_bn' => 'অফিস প্লাস', 'contact_person' => 'Sarah Ahmed', 'email' => 'sales@officeplus.com', 'phone' => '01798765432'],
            ['name_en' => 'Industrial Equipment Co', 'name_bn' => 'ইন্ডাস্ট্রিয়াল সরঞ্জাম', 'contact_person' => 'Mike Johnson', 'email' => 'info@industrial.com', 'phone' => '01656789012'],
            ['name_en' => 'Global Traders', 'name_bn' => 'গ্লোবাল ট্রেডার্স', 'contact_person' => 'Fatima Khan', 'email' => 'trade@global.com', 'phone' => '01534567890'],
            ['name_en' => 'Premium Distributors', 'name_bn' => 'প্রিমিয়াম ডিস্ট্রিবিউটর', 'contact_person' => 'David Lee', 'email' => 'supply@premium.com', 'phone' => '01912345678'],
            ['name_en' => 'Quality Imports', 'name_bn' => 'কোয়ালিটি আমদানি', 'contact_person' => 'Lisa Wong', 'email' => 'orders@quality.com', 'phone' => '01823456789'],
            ['name_en' => 'Express Wholesale', 'name_bn' => 'এক্সপ্রেস পাইকারি', 'contact_person' => 'Ahmed Hassan', 'email' => 'bulk@express.com', 'phone' => '01745678901'],
            ['name_en' => 'Mega Mart Supplier', 'name_bn' => 'মেগা মার্ট সাপ্লায়ার', 'contact_person' => 'Rachel Brown', 'email' => 'wholesale@megamart.com', 'phone' => '01656789234'],
        ];

        $nextSupCount = Supplier::max('id') ? Supplier::orderBy('id', 'desc')->first()->id + 1 : 1;
        foreach ($suppliers as $supplierData) {
            Supplier::firstOrCreate(
                ['email' => $supplierData['email']],
                array_merge(
                    $supplierData,
                    [
                        'company_id' => $company->id,
                        'code' => 'SUP-' . str_pad($nextSupCount++, 3, '0', STR_PAD_LEFT),
                        'is_active' => true
                    ]
                )
            );
        }

        // Create customers (10) - starting from next available number
        $customers = [
            ['name' => 'ABC Retail Store', 'email' => 'abc@retail.com', 'phone' => '01712223334', 'address' => '123 Main Street'],
            ['name' => 'XYZ Enterprises', 'email' => 'xyz@enterprises.com', 'phone' => '01823334445', 'address' => '456 Business Ave'],
            ['name' => 'Green Valley Trading', 'email' => 'greenvalley@trade.com', 'phone' => '01934445556', 'address' => '789 Trade Center'],
            ['name' => 'Star Shopping Center', 'email' => 'star@shopping.com', 'phone' => '01845556667', 'address' => '321 Shop Mall'],
            ['name' => 'Modern Outlets', 'email' => 'modern@outlets.com', 'phone' => '01956667778', 'address' => '654 Outlet Plaza'],
            ['name' => 'Central Department Store', 'email' => 'central@dept.com', 'phone' => '01867778889', 'address' => '987 Department Sq'],
            ['name' => 'Urban Markets', 'email' => 'urban@markets.com', 'phone' => '01978889990', 'address' => '111 Market Street'],
            ['name' => 'Elite Trading Co', 'email' => 'elite@trading.com', 'phone' => '01889990001', 'address' => '222 Elite Road'],
            ['name' => 'Express Distribution', 'email' => 'express@dist.com', 'phone' => '01790001112', 'address' => '333 Logistics Way'],
            ['name' => 'Premium Boutiques', 'email' => 'premium@boutiques.com', 'phone' => '01801112223', 'address' => '444 Fashion Boulevard'],
        ];

        $nextCustCount = Customer::max('id') ? Customer::orderBy('id', 'desc')->first()->id + 1 : 1;
        foreach ($customers as $customerData) {
            Customer::firstOrCreate(
                ['email' => $customerData['email']],
                array_merge(
                    $customerData,
                    [
                        'company_id' => $company->id,
                        'code' => 'CUST-' . str_pad($nextCustCount++, 3, '0', STR_PAD_LEFT),
                        'is_active' => true
                    ]
                )
            );
        }

        // Get or create categories
        $categories = [
            ['name_en' => 'Electronics', 'name_bn' => 'ইলেকট্রনিক্স', 'description' => 'Electronic items and gadgets'],
            ['name_en' => 'Stationery', 'name_bn' => 'স্টেশনারি', 'description' => 'Office stationery supplies'],
            ['name_en' => 'Furniture', 'name_bn' => 'আসবাবপত্র', 'description' => 'Office and industrial furniture'],
            ['name_en' => 'Tools & Equipment', 'name_bn' => 'সরঞ্জাম', 'description' => 'Tools and machinery'],
        ];

        $categoryMap = [];
        foreach ($categories as $catData) {
            $cat = ItemCategory::firstOrCreate(
                ['name_en' => $catData['name_en'], 'company_id' => $company->id],
                array_merge($catData, ['company_id' => $company->id])
            );
            $categoryMap[$catData['name_en']] = $cat->id;
        }

        // Create items (25)
        $items = [
            ['sku' => 'ITEM-001', 'name_en' => 'Dell Laptop 15"', 'name_bn' => 'ডেল ল্যাপটপ', 'category' => 'Electronics'],
            ['sku' => 'ITEM-002', 'name_en' => 'HP Desktop Computer', 'name_bn' => 'এইচপি ডেস্কটপ', 'category' => 'Electronics'],
            ['sku' => 'ITEM-003', 'name_en' => 'Monitor 24" LED', 'name_bn' => '২৪ ইঞ্চি মনিটর', 'category' => 'Electronics'],
            ['sku' => 'ITEM-004', 'name_en' => 'Keyboard Mechanical', 'name_bn' => 'মেকানিক্যাল কিবোর্ড', 'category' => 'Electronics'],
            ['sku' => 'ITEM-005', 'name_en' => 'Wireless Mouse', 'name_bn' => 'ওয়্যারলেস মাউস', 'category' => 'Electronics'],
            ['sku' => 'ITEM-006', 'name_en' => 'USB Cable 2m', 'name_bn' => 'ইউএসবি কেবল', 'category' => 'Electronics'],
            ['sku' => 'ITEM-007', 'name_en' => 'A4 Paper Ream', 'name_bn' => 'এ৪ কাগজ পাকেট', 'category' => 'Stationery'],
            ['sku' => 'ITEM-008', 'name_en' => 'Ball Pen Pack', 'name_bn' => 'বল কলম প্যাক', 'category' => 'Stationery'],
            ['sku' => 'ITEM-009', 'name_en' => 'Notebook A4', 'name_bn' => 'নোটবুক', 'category' => 'Stationery'],
            ['sku' => 'ITEM-010', 'name_en' => 'Pencil Box 12', 'name_bn' => 'পেন্সিল বক্স', 'category' => 'Stationery'],
            ['sku' => 'ITEM-011', 'name_en' => 'Office Table', 'name_bn' => 'অফিস টেবিল', 'category' => 'Furniture'],
            ['sku' => 'ITEM-012', 'name_en' => 'Office Chair', 'name_bn' => 'অফিস চেয়ার', 'category' => 'Furniture'],
            ['sku' => 'ITEM-013', 'name_en' => 'Filing Cabinet', 'name_bn' => 'ফাইলিং ক্যাবিনেট', 'category' => 'Furniture'],
            ['sku' => 'ITEM-014', 'name_en' => 'Bookshelf', 'name_bn' => 'বুক শেলফ', 'category' => 'Furniture'],
            ['sku' => 'ITEM-015', 'name_en' => 'Power Drill', 'name_bn' => 'পাওয়ার ড্রিল', 'category' => 'Tools & Equipment'],
            ['sku' => 'ITEM-016', 'name_en' => 'Cordless Screwdriver', 'name_bn' => 'স্ক্রু ড্রাইভার', 'category' => 'Tools & Equipment'],
            ['sku' => 'ITEM-017', 'name_en' => 'Tool Set 25Pcs', 'name_bn' => 'টুল সেট', 'category' => 'Tools & Equipment'],
            ['sku' => 'ITEM-018', 'name_en' => 'Safety Helmet', 'name_bn' => 'নিরাপত্তা হেলমেট', 'category' => 'Tools & Equipment'],
            ['sku' => 'ITEM-019', 'name_en' => 'LED Desk Lamp', 'name_bn' => 'ডেস্ক ল্যাম্প', 'category' => 'Electronics'],
            ['sku' => 'ITEM-020', 'name_en' => 'Printer HP A4', 'name_bn' => 'এইচপি প্রিন্টার', 'category' => 'Electronics'],
            ['sku' => 'ITEM-021', 'name_en' => 'Scanner Document', 'name_bn' => 'ডকুমেন্ট স্ক্যানার', 'category' => 'Electronics'],
            ['sku' => 'ITEM-022', 'name_en' => 'Web Camera', 'name_bn' => 'ওয়েব ক্যামেরা', 'category' => 'Electronics'],
            ['sku' => 'ITEM-023', 'name_en' => 'Speaker Portable', 'name_bn' => 'পোর্টেবল স্পীকার', 'category' => 'Electronics'],
            ['sku' => 'ITEM-024', 'name_en' => 'Headphones Wireless', 'name_bn' => 'ওয়্যারলেস হেডফোন', 'category' => 'Electronics'],
            ['sku' => 'ITEM-025', 'name_en' => 'Sticky Notes Pack', 'name_bn' => 'স্টিকি নোট প্যাক', 'category' => 'Stationery'],
        ];

        foreach ($items as $itemData) {
            $categoryId = $categoryMap[$itemData['category']];
            Item::firstOrCreate(
                ['sku' => $itemData['sku']],
                [
                    'name_en' => $itemData['name_en'],
                    'name_bn' => $itemData['name_bn'],
                    'category_id' => $categoryId,
                    'company_id' => $company->id,
                    'uom_id' => 1,
                    'vat_rate_id' => 1,
                ]
            );
        }

        echo "✅ Comprehensive test data created:\n";
        echo "   - 8 Suppliers\n";
        echo "   - 10 Customers\n";
        echo "   - 4 Item Categories\n";
        echo "   - 25 Items (Products)\n";
    }
}
