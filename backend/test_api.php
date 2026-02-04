<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

// Test database connection
try {
    $warehouses = \App\Models\Warehouse::all();
    echo "Warehouses found: " . count($warehouses) . "\n";
    
    if (count($warehouses) > 0) {
        echo json_encode($warehouses, JSON_PRETTY_PRINT) . "\n";
    }
    
    $suppliers = \App\Models\Supplier::all();
    echo "\nSuppliers found: " . count($suppliers) . "\n";
    
    $items = \App\Models\Item::all();
    echo "\nItems found: " . count($items) . "\n";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
?>
