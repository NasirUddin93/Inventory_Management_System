<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TruncateSeeder extends Seeder
{
    public function run(): void
    {
        DB::statement('SET FOREIGN_KEY_CHECKS=0');
        DB::table('companies')->truncate();
        DB::table('permissions')->truncate();
        DB::table('roles')->truncate();
        DB::table('role_permissions')->truncate();
        DB::table('status_types')->truncate();
        DB::table('item_categories')->truncate();
        DB::table('units_of_measure')->truncate();
        DB::table('vat_rates')->truncate();
        DB::table('transaction_types')->truncate();
        DB::table('warehouses')->truncate();
        DB::table('suppliers')->truncate();
        DB::table('customers')->truncate();
        DB::statement('SET FOREIGN_KEY_CHECKS=1');
    }
}
