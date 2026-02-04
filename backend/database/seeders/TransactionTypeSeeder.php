<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TransactionTypeSeeder extends Seeder
{
    public function run(): void
    {
        $types = [
            ['code' => 'OPENING', 'description' => 'Opening Stock'],
            ['code' => 'PURCHASE', 'description' => 'Purchase from Supplier'],
            ['code' => 'SALES', 'description' => 'Sale to Customer'],
            ['code' => 'RETURN_IN', 'description' => 'Return from Customer'],
            ['code' => 'RETURN_OUT', 'description' => 'Return to Supplier'],
            ['code' => 'DAMAGE', 'description' => 'Damaged Stock'],
            ['code' => 'LOSS', 'description' => 'Stock Loss'],
            ['code' => 'ADJUSTMENT', 'description' => 'Stock Adjustment'],
            ['code' => 'TRANSFER_IN', 'description' => 'Transfer In (from another warehouse)'],
            ['code' => 'TRANSFER_OUT', 'description' => 'Transfer Out (to another warehouse)'],
        ];

        DB::table('transaction_types')->insert($types);
    }
}
