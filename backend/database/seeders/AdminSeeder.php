<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Role;
use App\Models\Company;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     * 
     * Creates default admin user for the system
     */
    public function run(): void
    {
        // Get or create the main company
        $company = Company::firstOrCreate(
            ['code' => 'COMP-001'],
            [
                'name' => 'Main Company',
                'short_name' => 'MAIN',
                'biin' => 'BIIN-001',
                'tax_id' => 'BIN-001',
                'address' => 'Dhaka, Bangladesh',
                'city' => 'Dhaka',
                'country' => 'Bangladesh',
                'phone' => '01700000000',
                'email' => 'info@company.com',
                'is_active' => true,
            ]
        );

        // Create admin user
        $adminUser = User::firstOrCreate(
            ['email' => 'admin@example.com'],
            [
                'name' => 'Admin User',
                'password' => Hash::make('password'),
                'company_id' => $company->id,
                'phone' => '01700000001',
                'is_active' => true,
            ]
        );

        // Get or create admin role
        $adminRole = Role::firstOrCreate(
            ['name' => 'admin', 'company_id' => $company->id],
            ['description' => 'System Administrator', 'is_active' => true]
        );

        // Assign admin role to user (if not already assigned)
        if (!$adminUser->roles()->where('role_id', $adminRole->id)->exists()) {
            $adminUser->roles()->attach($adminRole);
        }

        // Log the operation
        echo "✅ Admin user created/verified:\n";
        echo "   Email: admin@example.com\n";
        echo "   Password: password\n";
        echo "   Company: {$company->name}\n";
        echo "   Role: {$adminRole->name}\n";
    }
}
