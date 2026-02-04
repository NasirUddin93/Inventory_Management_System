<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Role;
use App\Models\Company;
use App\Models\Warehouse;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     * 
     * Creates test users with different roles and warehouses
     */
    public function run(): void
    {
        // Get the main company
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

        // Get warehouses
        $warehouses = Warehouse::take(2)->get();

        // Define users to create with roles
        $usersData = [
            // Admin users (2)
            ['name' => 'Admin User', 'email' => 'admin@example.com', 'password' => 'password', 'role' => 'admin'],
            ['name' => 'System Administrator', 'email' => 'sysadmin@company.com', 'password' => 'password', 'role' => 'admin'],

            // Warehouse Manager (3)
            ['name' => 'Warehouse Manager - Main', 'email' => 'warehouse.manager.1@company.com', 'password' => 'password', 'role' => 'warehouse_manager'],
            ['name' => 'Warehouse Manager - Branch', 'email' => 'warehouse.manager.2@company.com', 'password' => 'password', 'role' => 'warehouse_manager'],
            ['name' => 'Senior Warehouse Keeper', 'email' => 'warehouse.manager.3@company.com', 'password' => 'password', 'role' => 'warehouse_manager'],

            // Purchase Officers (4)
            ['name' => 'Purchase Officer', 'email' => 'purchase.officer.1@company.com', 'password' => 'password', 'role' => 'purchase_officer'],
            ['name' => 'Senior Purchase Officer', 'email' => 'purchase.officer.2@company.com', 'password' => 'password', 'role' => 'purchase_officer'],
            ['name' => 'Purchase Supervisor', 'email' => 'purchase.officer.3@company.com', 'password' => 'password', 'role' => 'purchase_officer'],
            ['name' => 'Purchase Coordinator', 'email' => 'purchase.officer.4@company.com', 'password' => 'password', 'role' => 'purchase_officer'],

            // Sales Officers (4)
            ['name' => 'Sales Officer', 'email' => 'sales.officer.1@company.com', 'password' => 'password', 'role' => 'sales_officer'],
            ['name' => 'Senior Sales Officer', 'email' => 'sales.officer.2@company.com', 'password' => 'password', 'role' => 'sales_officer'],
            ['name' => 'Sales Supervisor', 'email' => 'sales.officer.3@company.com', 'password' => 'password', 'role' => 'sales_officer'],
            ['name' => 'Sales Executive', 'email' => 'sales.officer.4@company.com', 'password' => 'password', 'role' => 'sales_officer'],

            // Stock Officers (4)
            ['name' => 'Stock Officer', 'email' => 'stock.officer.1@company.com', 'password' => 'password', 'role' => 'stock_officer'],
            ['name' => 'Senior Stock Officer', 'email' => 'stock.officer.2@company.com', 'password' => 'password', 'role' => 'stock_officer'],
            ['name' => 'Stock Auditor', 'email' => 'stock.officer.3@company.com', 'password' => 'password', 'role' => 'stock_officer'],
            ['name' => 'Stock Controller', 'email' => 'stock.officer.4@company.com', 'password' => 'password', 'role' => 'stock_officer'],

            // Accounts Officers (3)
            ['name' => 'Accounts Officer', 'email' => 'accounts.officer.1@company.com', 'password' => 'password', 'role' => 'accounts_officer'],
            ['name' => 'Senior Accounts Officer', 'email' => 'accounts.officer.2@company.com', 'password' => 'password', 'role' => 'accounts_officer'],
            ['name' => 'Finance Coordinator', 'email' => 'accounts.officer.3@company.com', 'password' => 'password', 'role' => 'accounts_officer'],

            // Report Officers (3)
            ['name' => 'Report Officer', 'email' => 'report.officer.1@company.com', 'password' => 'password', 'role' => 'report_officer'],
            ['name' => 'Analytics Officer', 'email' => 'report.officer.2@company.com', 'password' => 'password', 'role' => 'report_officer'],
            ['name' => 'Business Analyst', 'email' => 'report.officer.3@company.com', 'password' => 'password', 'role' => 'report_officer'],

            // Delivery Officers (2)
            ['name' => 'Delivery Officer', 'email' => 'delivery.officer.1@company.com', 'password' => 'password', 'role' => 'delivery_officer'],
            ['name' => 'Logistics Coordinator', 'email' => 'delivery.officer.2@company.com', 'password' => 'password', 'role' => 'delivery_officer'],

            // GRN Officers (2)
            ['name' => 'GRN Officer', 'email' => 'grn.officer.1@company.com', 'password' => 'password', 'role' => 'grn_officer'],
            ['name' => 'Receiving Supervisor', 'email' => 'grn.officer.2@company.com', 'password' => 'password', 'role' => 'grn_officer'],
        ];

        // Get or create all roles
        $roleNames = array_unique(array_column($usersData, 'role'));
        $roles = [];
        foreach ($roleNames as $roleName) {
            $roles[$roleName] = Role::firstOrCreate(
                ['name' => $roleName, 'company_id' => $company->id],
                ['description' => ucfirst(str_replace('_', ' ', $roleName)), 'is_active' => true]
            );
        }

        // Create users
        $count = 0;
        foreach ($usersData as $userData) {
            $roleName = $userData['role'];
            $role = $roles[$roleName];

            $user = User::firstOrCreate(
                ['email' => $userData['email']],
                [
                    'name' => $userData['name'],
                    'password' => Hash::make($userData['password']),
                    'company_id' => $company->id,
                    'phone' => '0170' . str_pad($count, 7, '0', STR_PAD_LEFT),
                    'is_active' => true,
                ]
            );

            // Assign role if not already assigned
            if (!$user->roles()->where('role_id', $role->id)->exists()) {
                $user->roles()->attach($role);
            }

            // Assign warehouses randomly
            if ($warehouses->count() > 0) {
                $assignedWarehouses = $warehouses->random(min(2, $warehouses->count()))->pluck('id')->toArray();
                $isDefault = true;
                foreach ($assignedWarehouses as $warehouseId) {
                    if (!$user->warehouses()->where('warehouse_id', $warehouseId)->exists()) {
                        $user->warehouses()->attach($warehouseId, ['is_default' => $isDefault]);
                        $isDefault = false;
                    }
                }
            }

            $count++;
        }

        echo "✅ User seeding completed!\n";
        echo "   Total users created: " . count($usersData) . "\n";
        echo "   Company: {$company->name}\n";
        echo "   Roles created: " . count($roles) . "\n";
        echo "\nTest Credentials:\n";
        echo "   Email: admin@example.com\n";
        echo "   Password: password\n";
    }
}
