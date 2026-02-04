<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class CompanySeeder extends Seeder
{
    public function run(): void
    {
        $companies = [
            [
                'code' => 'COMP-001',
                'name' => 'Main Company',
                'short_name' => 'MAIN',
                'biin' => 'BIIN-001',
                'tax_id' => 'BIN-001',
                'registration_date' => Carbon::now()->subYear(),
                'address' => 'Dhaka, Bangladesh',
                'city' => 'Dhaka',
                'country' => 'Bangladesh',
                'phone' => '01700000000',
                'email' => 'info@company.com',
                'is_active' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ];

        DB::table('companies')->insert($companies);
    }
}
