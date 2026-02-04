<?php
$host = '127.0.0.1';
$db = 'inventory_management_system';
$user = 'root';
$pass = '';

$conn = new PDO("mysql:host=$host;dbname=$db", $user, $pass);
$conn->exec('SET FOREIGN_KEY_CHECKS=0');
$tables = $conn->query('SHOW TABLES')->fetchAll(PDO::FETCH_COLUMN);
foreach ($tables as $table) {
    $conn->exec("DROP TABLE `$table`");
}
$conn->exec('SET FOREIGN_KEY_CHECKS=1');
echo "All tables dropped\n";
