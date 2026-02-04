<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class PermissionSeeder extends Seeder
{
    public function run(): void
    {
        $permissions = [
            // Item Management
            ['module' => 'items', 'action' => 'create', 'description' => 'Create new items', 'is_active' => true],
            ['module' => 'items', 'action' => 'read', 'description' => 'View items', 'is_active' => true],
            ['module' => 'items', 'action' => 'update', 'description' => 'Update items', 'is_active' => true],
            ['module' => 'items', 'action' => 'delete', 'description' => 'Delete items', 'is_active' => true],

            // Purchase Management
            ['module' => 'purchases', 'action' => 'create', 'description' => 'Create purchase orders', 'is_active' => true],
            ['module' => 'purchases', 'action' => 'read', 'description' => 'View purchase orders', 'is_active' => true],
            ['module' => 'purchases', 'action' => 'update', 'description' => 'Update purchase orders', 'is_active' => true],
            ['module' => 'purchases', 'action' => 'approve', 'description' => 'Approve purchase orders', 'is_active' => true],
            ['module' => 'purchases', 'action' => 'delete', 'description' => 'Delete purchase orders', 'is_active' => true],

            // Sales Management
            ['module' => 'sales', 'action' => 'create', 'description' => 'Create sales orders', 'is_active' => true],
            ['module' => 'sales', 'action' => 'read', 'description' => 'View sales orders', 'is_active' => true],
            ['module' => 'sales', 'action' => 'update', 'description' => 'Update sales orders', 'is_active' => true],
            ['module' => 'sales', 'action' => 'approve', 'description' => 'Approve sales orders', 'is_active' => true],
            ['module' => 'sales', 'action' => 'delete', 'description' => 'Delete sales orders', 'is_active' => true],

            // Stock Management
            ['module' => 'stock', 'action' => 'read', 'description' => 'View stock', 'is_active' => true],
            ['module' => 'stock', 'action' => 'transfer', 'description' => 'Transfer stock', 'is_active' => true],
            ['module' => 'stock', 'action' => 'adjust', 'description' => 'Adjust stock', 'is_active' => true],
            ['module' => 'stock', 'action' => 'approve', 'description' => 'Approve stock adjustments', 'is_active' => true],

            // Reports
            ['module' => 'reports', 'action' => 'read', 'description' => 'View reports', 'is_active' => true],
            ['module' => 'reports', 'action' => 'export', 'description' => 'Export reports', 'is_active' => true],

            // Audit & Admin
            ['module' => 'audit', 'action' => 'read', 'description' => 'View audit logs', 'is_active' => true],
            ['module' => 'admin', 'action' => 'manage_users', 'description' => 'Manage users', 'is_active' => true],
            ['module' => 'admin', 'action' => 'manage_roles', 'description' => 'Manage roles', 'is_active' => true],
            ['module' => 'admin', 'action' => 'manage_warehouses', 'description' => 'Manage warehouses', 'is_active' => true],
        ];

        DB::table('permissions')->insert($permissions);
    }
}
