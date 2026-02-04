<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class UnitsOfMeasureSeeder extends Seeder
{
    public function run(): void
    {
        $units = [
            ['code' => 'PCS', 'name_en' => 'Pieces', 'name_bn' => 'টুকরো', 'is_active' => true],
            ['code' => 'KG', 'name_en' => 'Kilogram', 'name_bn' => 'কিলোগ্রাম', 'is_active' => true],
            ['code' => 'LITER', 'name_en' => 'Liter', 'name_bn' => 'লিটার', 'is_active' => true],
            ['code' => 'ML', 'name_en' => 'Milliliter', 'name_bn' => 'মিলিলিটার', 'is_active' => true],
            ['code' => 'BOX', 'name_en' => 'Box', 'name_bn' => 'বাক্স', 'is_active' => true],
            ['code' => 'DOZEN', 'name_en' => 'Dozen', 'name_bn' => 'ডজন', 'is_active' => true],
            ['code' => 'METER', 'name_en' => 'Meter', 'name_bn' => 'মিটার', 'is_active' => true],
            ['code' => 'CM', 'name_en' => 'Centimeter', 'name_bn' => 'সেন্টিমিটার', 'is_active' => true],
            ['code' => 'GRAM', 'name_en' => 'Gram', 'name_bn' => 'গ্রাম', 'is_active' => true],
            ['code' => 'PACK', 'name_en' => 'Pack', 'name_bn' => 'প্যাকেট', 'is_active' => true],
            ['code' => 'ROLL', 'name_en' => 'Roll', 'name_bn' => 'রোল', 'is_active' => true],
            ['code' => 'BUNDLE', 'name_en' => 'Bundle', 'name_bn' => 'বান্ডেল', 'is_active' => true],
        ];

        DB::table('units_of_measure')->insert($units);
    }
}
