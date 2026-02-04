<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            TruncateSeeder::class,
            CompanySeeder::class,
            PermissionSeeder::class,
            AdminSeeder::class,
            UserSeeder::class,
            StatusTypeSeeder::class,
            VatRateSeeder::class,
            UnitsOfMeasureSeeder::class,
            TransactionTypeSeeder::class,
            CompleteSystemSeeder::class, // Complete sample data for testing
        ]);
    }
}
