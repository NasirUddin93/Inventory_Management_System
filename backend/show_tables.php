<?php

$host = '127.0.0.1';
$db = 'inventory_management_system';
$user = 'root';
$pass = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db", $user, $pass);
    $stmt = $pdo->query("SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = '$db' ORDER BY TABLE_NAME");
    $tables = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "========================================\n";
    echo "Database: $db\n";
    echo "Total Tables: " . count($tables) . "\n";
    echo "========================================\n\n";
    
    foreach($tables as $i => $table) {
        echo ($i + 1) . ". " . $table['TABLE_NAME'] . "\n";
    }
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
