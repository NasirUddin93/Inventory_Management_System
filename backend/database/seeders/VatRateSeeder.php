<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class VatRateSeeder extends Seeder
{
    public function run(): void
    {
        $rates = [
            ['rate' => 0.00, 'rate_name' => 'Zero Rated', 'is_active' => true],
            ['rate' => 5.00, 'rate_name' => 'Reduced Rate (5%)', 'is_active' => true],
            ['rate' => 15.00, 'rate_name' => 'Standard Rate (15%)', 'is_active' => true],
        ];

        DB::table('vat_rates')->insert($rates);
    }
}
