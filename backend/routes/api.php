<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\V1\AuditController;
use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\CategoryController;
use App\Http\Controllers\Api\V1\CustomerController;
use App\Http\Controllers\Api\V1\ItemController;
use App\Http\Controllers\Api\V1\PurchaseController;
use App\Http\Controllers\Api\V1\ReportController as V1ReportController;
use App\Http\Controllers\Api\V1\SalesController;
use App\Http\Controllers\Api\V1\SettingsController;
use App\Http\Controllers\Api\V1\StockController;
use App\Http\Controllers\Api\V1\SupplierController;
use App\Http\Controllers\Api\V1\UserController;
use App\Http\Controllers\Api\V1\WarehouseController;

Route::prefix('v1')->group(function () {
    Route::get('/health', fn () => ['status' => 'ok']);

    // Public auth endpoints
    Route::post('/auth/login', [AuthController::class, 'login']);
    
    // Protected auth endpoints
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::get('/auth/me', [AuthController::class, 'me']);
    });

    Route::middleware('auth:sanctum')->group(function () {
        Route::apiResource('categories', CategoryController::class);
        Route::apiResource('customers', CustomerController::class);
        Route::apiResource('items', ItemController::class);
        Route::apiResource('warehouses', WarehouseController::class);
        Route::apiResource('suppliers', SupplierController::class);
        Route::apiResource('users', UserController::class);

        Route::get('stock/balance', [StockController::class, 'balance']);
        Route::post('stock/opening-entry', [StockController::class, 'opening']);
        Route::post('stock/adjustments', [StockController::class, 'adjustment']);

        Route::apiResource('purchases', PurchaseController::class)->only(['index', 'show', 'store', 'update']);
        Route::apiResource('sales', SalesController::class)->only(['index', 'show', 'store', 'update']);

        Route::get('reports/stock-summary', [V1ReportController::class, 'stockSummary']);
        Route::get('reports/stock-movement', [V1ReportController::class, 'stockMovement']);
        Route::get('reports/vat-summary', [V1ReportController::class, 'vatSummary']);

        Route::get('audit-logs', [AuditController::class, 'index']);

        // Settings
        Route::get('settings', [SettingsController::class, 'index']);
        Route::put('settings/company', [SettingsController::class, 'updateCompanyProfile']);
        Route::put('settings/system', [SettingsController::class, 'updateSystemSettings']);
    });
});

// Phase 4 Implementation: Enhanced APIs
use App\Http\Controllers\Api\{
    PurchaseOrderController,
    SalesOrderController,
    GoodsReceiveNoteController,
    StockBalanceController,
    DeliveryNoteController,
    StockTransferController,
    StockAdjustmentController,
    ReportController,
    DashboardController,
};
use App\Http\Controllers\Api\V1\ForecastingController;

Route::prefix('v1')->group(function () {
    // Dashboard Stats (temporary: no auth for testing)
    Route::get('dashboard/stats', [DashboardController::class, 'stats']);
    Route::get('dashboard/recent-transactions', [DashboardController::class, 'recentTransactions']);
    Route::get('dashboard/warehouse-stock', [DashboardController::class, 'warehouseStock']);
    Route::get('dashboard/low-stock-items', [DashboardController::class, 'lowStockItems']);
    // Purchase Order Management
    Route::apiResource('purchase-orders', PurchaseOrderController::class);
    Route::post('purchase-orders/{id}/approve', [PurchaseOrderController::class, 'approve']);

    // Goods Receive Notes
    Route::apiResource('goods-receive-notes', GoodsReceiveNoteController::class);
    Route::post('goods-receive-notes/{id}/approve', [GoodsReceiveNoteController::class, 'approve']);
    Route::post('goods-receive-notes/{id}/receive-item', [GoodsReceiveNoteController::class, 'receiveItem']);

    // Sales Order Management
    Route::apiResource('sales-orders', SalesOrderController::class);
    Route::post('sales-orders/{id}/confirm', [SalesOrderController::class, 'confirm']);

    // Delivery Notes
    Route::apiResource('delivery-notes', DeliveryNoteController::class);
    Route::post('delivery-notes/{id}/pack-item', [DeliveryNoteController::class, 'packItem']);
    Route::post('delivery-notes/{id}/approve', [DeliveryNoteController::class, 'approve']);

    // Stock Transfers
    Route::apiResource('stock-transfers', StockTransferController::class);
    Route::post('stock-transfers/{id}/add-item', [StockTransferController::class, 'addItem']);
    Route::post('stock-transfers/{id}/ship', [StockTransferController::class, 'ship']);
    Route::post('stock-transfers/{id}/receive', [StockTransferController::class, 'receive']);

    // Stock Adjustments
    Route::apiResource('stock-adjustments', StockAdjustmentController::class);
    Route::post('stock-adjustments/{id}/add-item', [StockAdjustmentController::class, 'addItem']);
    Route::post('stock-adjustments/{id}/approve', [StockAdjustmentController::class, 'approve']);
    Route::get('stock-adjustments/{id}/variances', [StockAdjustmentController::class, 'getVariances']);

    // Stock Balances and Inventory
    Route::apiResource('stock-balances', StockBalanceController::class)->only(['index', 'show']);
    Route::get('stock-balances/warehouse/{warehouse_id}', [StockBalanceController::class, 'byWarehouse']);
    Route::get('stock-balances/item/{item_id}', [StockBalanceController::class, 'byItem']);
    Route::get('stock/available/{item_id}', [StockBalanceController::class, 'getAvailable']);

    // Reports
    Route::get('reports/stock-summary', [ReportController::class, 'stockSummary']);
    Route::get('reports/stock-by-warehouse', [ReportController::class, 'stockByWarehouse']);
    Route::get('reports/low-stock', [ReportController::class, 'lowStock']);
    Route::get('reports/stock-movement', [ReportController::class, 'stockMovement']);
    Route::get('reports/purchase-analytics', [ReportController::class, 'purchaseAnalytics']);
    Route::get('reports/sales-analytics', [ReportController::class, 'salesAnalytics']);
    Route::get('reports/vat-summary', [ReportController::class, 'vatSummary']);
    Route::get('reports/inventory-valuation', [ReportController::class, 'inventoryValuation']);
    Route::get('reports/dashboard-kpis', [ReportController::class, 'dashboardKpis']);
    Route::get('reports/expiry', [ReportController::class, 'expiryReport']);
    Route::get('reports/supplier-performance', [ReportController::class, 'supplierPerformance']);

    // Forecasting & Advanced Analytics
    Route::get('forecasting/demand', [ForecastingController::class, 'demandForecast']);
    Route::get('forecasting/multi-item', [ForecastingController::class, 'multiItemForecast']);
    Route::get('forecasting/replenishment', [ForecastingController::class, 'replenishmentRecommendation']);
    Route::get('forecasting/seasonal', [ForecastingController::class, 'seasonalAnalysis']);
    Route::get('forecasting/dashboard', [ForecastingController::class, 'dashboardSummary']);
});
