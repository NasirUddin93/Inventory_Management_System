<?php

namespace Database\Seeders;

use App\Models\Company;
use App\Models\Item;
use App\Models\ItemCategory;
use App\Models\Warehouse;
use App\Models\Supplier;
use App\Models\Customer;
use Illuminate\Database\Seeder;

class TestDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $company = Company::first();
        if (!$company) return;

        // Create Categories
        $categoryElectronics = ItemCategory::create([
            'company_id' => $company->id,
            'name_en' => 'Electronics',
            'name_bn' => 'ইলেকট্রনিক্স',
            'description' => 'Electronic items and components',
        ]);

        $categoryStationery = ItemCategory::create([
            'company_id' => $company->id,
            'name_en' => 'Stationery',
            'name_bn' => 'স্টেশনারি',
            'description' => 'Office stationery supplies',
        ]);

        // Create Items
        $items = [
            [
                'sku' => 'ITEM-001',
                'name_en' => 'Laptop Computer',
                'name_bn' => 'ল্যাপটপ কম্পিউটার',
                'category_id' => $categoryElectronics->id,
                'uom_id' => 1,
                'vat_rate_id' => 1,
            ],
            [
                'sku' => 'ITEM-002',
                'name_en' => 'USB Cable',
                'name_bn' => 'ইউএসবি কেবল',
                'category_id' => $categoryElectronics->id,
                'uom_id' => 1,
                'vat_rate_id' => 1,
            ],
            [
                'sku' => 'ITEM-003',
                'name_en' => 'A4 Paper',
                'name_bn' => 'এ৪ কাগজ',
                'category_id' => $categoryStationery->id,
                'uom_id' => 1,
                'vat_rate_id' => 1,
            ],
            [
                'sku' => 'ITEM-004',
                'name_en' => 'Ball Pen',
                'name_bn' => 'বল কলম',
                'category_id' => $categoryStationery->id,
                'uom_id' => 1,
                'vat_rate_id' => 1,
            ],
            [
                'sku' => 'ITEM-005',
                'name_en' => 'Monitor',
                'name_bn' => 'মনিটর',
                'category_id' => $categoryElectronics->id,
                'uom_id' => 1,
                'vat_rate_id' => 1,
            ],
        ];

        foreach ($items as $itemData) {
            Item::create(array_merge($itemData, ['company_id' => $company->id]));
        }

        // Create Warehouses
        $warehouses = [
            [
                'code' => 'WH-001', 
                'name_en' => 'Main Warehouse',
                'name_bn' => 'প্রধান গোডাউন',
                'location' => 'Dhaka'
            ],
            [
                'code' => 'WH-002', 
                'name_en' => 'Chittagong Branch',
                'name_bn' => 'চট্টগ্রাম শাখা',
                'location' => 'Chittagong'
            ],
            [
                'code' => 'WH-003', 
                'name_en' => 'Sylhet Store',
                'name_bn' => 'সিলেট স্টোর',
                'location' => 'Sylhet'
            ],
        ];

        foreach ($warehouses as $warehouseData) {
            Warehouse::create(array_merge($warehouseData, ['company_id' => $company->id]));
        }

        // Create Suppliers
        $suppliers = [
            [
                'code' => 'SUP-001', 
                'name_en' => 'Tech Supplies Ltd',
                'name_bn' => 'টেক সরবরাহ লিঃ',
                'contact_person' => 'Ahmed Khan', 
                'phone' => '01700-000001',
                'email' => 'contact@techsupplies.com',
                'is_active' => true,
            ],
            [
                'code' => 'SUP-002', 
                'name_en' => 'Office Solutions',
                'name_bn' => 'অফিস সমাধান',
                'contact_person' => 'Fatima Ahmed', 
                'phone' => '01700-000002',
                'email' => 'info@officesolutions.com',
                'is_active' => true,
            ],
        ];

        foreach ($suppliers as $supplierData) {
            Supplier::create(array_merge($supplierData, ['company_id' => $company->id]));
        }

        // Create Customers
        $customers = [
            [
                'code' => 'CUST-001', 
                'name' => 'XYZ Corporation',
                'phone' => '01700-000003',
                'email' => 'info@xyzcorp.com',
                'is_active' => true,
            ],
            [
                'code' => 'CUST-002', 
                'name' => 'ABC Enterprises',
                'phone' => '01700-000004',
                'email' => 'contact@abcenterprise.com',
                'is_active' => true,
            ],
        ];

        foreach ($customers as $customerData) {
            Customer::create(array_merge($customerData, ['company_id' => $company->id]));
        }
    }
}
