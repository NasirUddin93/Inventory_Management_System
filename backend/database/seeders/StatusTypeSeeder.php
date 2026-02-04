<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class StatusTypeSeeder extends Seeder
{
    public function run(): void
    {
        $statuses = [
            // Purchase Orders
            ['module' => 'purchase_orders', 'status_code' => 'DRAFT', 'display_name' => 'Draft PO'],
            ['module' => 'purchase_orders', 'status_code' => 'SUBMITTED', 'display_name' => 'Submitted PO'],
            ['module' => 'purchase_orders', 'status_code' => 'APPROVED', 'display_name' => 'Approved PO'],
            ['module' => 'purchase_orders', 'status_code' => 'CANCELLED', 'display_name' => 'Cancelled PO'],

            // Goods Receive Notes
            ['module' => 'goods_receive_notes', 'status_code' => 'DRAFT', 'display_name' => 'Draft GRN'],
            ['module' => 'goods_receive_notes', 'status_code' => 'SUBMITTED', 'display_name' => 'Submitted GRN'],
            ['module' => 'goods_receive_notes', 'status_code' => 'APPROVED', 'display_name' => 'Approved GRN'],
            ['module' => 'goods_receive_notes', 'status_code' => 'REJECTED', 'display_name' => 'Rejected GRN'],

            // Sales Orders
            ['module' => 'sales_orders', 'status_code' => 'DRAFT', 'display_name' => 'Draft SO'],
            ['module' => 'sales_orders', 'status_code' => 'SUBMITTED', 'display_name' => 'Submitted SO'],
            ['module' => 'sales_orders', 'status_code' => 'APPROVED', 'display_name' => 'Approved SO'],
            ['module' => 'sales_orders', 'status_code' => 'DELIVERED', 'display_name' => 'Delivered SO'],
            ['module' => 'sales_orders', 'status_code' => 'CANCELLED', 'display_name' => 'Cancelled SO'],

            // Delivery Notes
            ['module' => 'delivery_notes', 'status_code' => 'DRAFT', 'display_name' => 'Draft DN'],
            ['module' => 'delivery_notes', 'status_code' => 'SUBMITTED', 'display_name' => 'Submitted DN'],
            ['module' => 'delivery_notes', 'status_code' => 'APPROVED', 'display_name' => 'Approved DN'],
            ['module' => 'delivery_notes', 'status_code' => 'DELIVERED', 'display_name' => 'Delivered DN'],

            // Sales Invoices
            ['module' => 'sales_invoices', 'status_code' => 'UNPAID', 'display_name' => 'Unpaid'],
            ['module' => 'sales_invoices', 'status_code' => 'PARTIAL', 'display_name' => 'Partially Paid'],
            ['module' => 'sales_invoices', 'status_code' => 'PAID', 'display_name' => 'Paid'],

            // Supplier Invoices
            ['module' => 'supplier_invoices', 'status_code' => 'PENDING', 'display_name' => 'Pending'],
            ['module' => 'supplier_invoices', 'status_code' => 'PARTIAL', 'display_name' => 'Partially Paid'],
            ['module' => 'supplier_invoices', 'status_code' => 'PAID', 'display_name' => 'Paid'],

            // Stock Transfers
            ['module' => 'stock_transfers', 'status_code' => 'DRAFT', 'display_name' => 'Draft Transfer'],
            ['module' => 'stock_transfers', 'status_code' => 'APPROVED', 'display_name' => 'Approved Transfer'],
            ['module' => 'stock_transfers', 'status_code' => 'IN_TRANSIT', 'display_name' => 'In Transit'],
            ['module' => 'stock_transfers', 'status_code' => 'RECEIVED', 'display_name' => 'Received Transfer'],

            // Stock Adjustments
            ['module' => 'stock_adjustments', 'status_code' => 'DRAFT', 'display_name' => 'Draft Adjustment'],
            ['module' => 'stock_adjustments', 'status_code' => 'SUBMITTED', 'display_name' => 'Submitted Adjustment'],
            ['module' => 'stock_adjustments', 'status_code' => 'APPROVED', 'display_name' => 'Approved Adjustment'],
            ['module' => 'stock_adjustments', 'status_code' => 'REJECTED', 'display_name' => 'Rejected Adjustment'],
        ];

        DB::table('status_types')->insert($statuses);
    }
}
