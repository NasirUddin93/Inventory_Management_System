# 🗺️ Implementation Architecture Map

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    Inventory Management System                   │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                   FRONTEND (React 18)                     │   │
│  │                                                            │   │
│  │  ┌─────────────────────────────────────────────────┐     │   │
│  │  │  New Pages Added:                               │     │   │
│  │  │  ✅ ExpiryReportPage.jsx (178 lines)            │     │   │
│  │  │  ✅ SupplierPerformancePage.jsx (254 lines)     │     │   │
│  │  │  ✅ useBarcodeScan.js hook (65 lines)           │     │   │
│  │  │  ✅ BarcodeScannerUI.jsx (88 lines)             │     │   │
│  │  └─────────────────────────────────────────────────┘     │   │
│  │                                                            │   │
│  │  Existing Pages:                                           │   │
│  │  • Dashboard, Inventory, Purchases, Sales, etc. (34 pages)│   │
│  │                                                            │   │
│  └──────────────────────────────────────────────────────────┘   │
│                           ▼                                       │
│              ┌─────────────────────────────┐                     │
│              │   API Service Layer         │                     │
│              │                             │                     │
│              │ • reportService.js (UPDATED)│                     │
│              │   - getExpiryReport()       │                     │
│              │   - getSupplierPerformance()│                     │
│              │ • masterService.js          │                     │
│              │ • authService.js            │                     │
│              │ • (8+ other services)       │                     │
│              └─────────────────────────────┘                     │
│                           ▼                                       │
├────────────────── HTTP/REST API ──────────────────────────────┤
│                     Axios + JWT Auth                            │
└────────────────────────────────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                   BACKEND (Laravel 11)                           │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  API Routes (routes/api.php - UPDATED):                  │   │
│  │                                                            │   │
│  │  ✅ GET  /api/v1/reports/expiry                          │   │
│  │  ✅ GET  /api/v1/reports/supplier-performance            │   │
│  │  + 50 existing endpoints                                  │   │
│  └──────────────────────────────────────────────────────────┘   │
│                           ▼                                       │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Controllers (UPDATED):                                  │   │
│  │                                                            │   │
│  │  ReportController:                                        │   │
│  │  ✅ expiryReport()          → returns expiry data        │   │
│  │  ✅ supplierPerformance()   → returns supplier metrics   │   │
│  │  + 8 existing endpoints                                   │   │
│  │                                                            │   │
│  │  + 10 other controllers                                   │   │
│  └──────────────────────────────────────────────────────────┘   │
│                           ▼                                       │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Services (UPDATED):                                     │   │
│  │                                                            │   │
│  │  ReportService:                                           │   │
│  │  ✅ getExpiryReport()                                     │   │
│  │     - Calculates DATEDIFF(exp_date, CURDATE())           │   │
│  │     - Applies status: Expired|Critical|Urgent|Warning    │   │
│  │     - Filters by days_ahead & warehouse_id              │   │
│  │     - Returns: Array<Batch>                              │   │
│  │                                                            │   │
│  │  ✅ getSupplierPerformance()                              │   │
│  │     - Calculates 7 metrics per supplier                   │   │
│  │     - Counts total orders, completed orders              │   │
│  │     - Calculates completion rate percentage              │   │
│  │     - Returns: Array<SupplierMetrics>                    │   │
│  │                                                            │   │
│  │  + 7 existing report methods                              │   │
│  │                                                            │   │
│  │  + 8 other services                                       │   │
│  └──────────────────────────────────────────────────────────┘   │
│                           ▼                                       │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Models (NO CHANGES):                                    │   │
│  │                                                            │   │
│  │  Batch          - batch_number, exp_date, mfg_date      │   │
│  │  Item           - sku, name_en, name_ar                  │   │
│  │  Supplier       - name_en, contact_person, phone        │   │
│  │  PurchaseOrder  - status, created_at                     │   │
│  │  + 15+ other models                                       │   │
│  │                                                            │   │
│  │  Schema Already Supports:                                │   │
│  │  ✅ batches.exp_date (DATETIME)                          │   │
│  │  ✅ batches.mfg_date (DATETIME)                          │   │
│  │  ✅ suppliers.contact_person (VARCHAR)                   │   │
│  │  ✅ purchase_orders.status (ENUM)                        │   │
│  └──────────────────────────────────────────────────────────┘   │
│                           ▼                                       │
├────────────── Database Connection (PDO) ──────────────────────┤
│                     MySQL Connection Pool                       │
└────────────────────────────────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                  DATABASE (MySQL)                                │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Core Tables Used by New Features:                       │   │
│  │                                                            │   │
│  │  📋 batches                                               │   │
│  │     - id, batch_number, item_id, warehouse_id            │   │
│  │     - exp_date, mfg_date ← KEY FIELDS                   │   │
│  │     - quantity, created_at                                │   │
│  │                                                            │   │
│  │  📋 items                                                 │   │
│  │     - id, sku, name_en, name_ar                          │   │
│  │     - item_category_id                                    │   │
│  │                                                            │   │
│  │  📋 suppliers                                             │   │
│  │     - id, name_en, contact_person, phone                 │   │
│  │     - company_id                                          │   │
│  │                                                            │   │
│  │  📋 purchase_orders                                       │   │
│  │     - id, supplier_id, status, created_at ← KEY FIELDS   │   │
│  │     - company_id                                          │   │
│  │                                                            │   │
│  │  📋 purchase_order_items                                  │   │
│  │     - id, purchase_order_id, item_id, line_total         │   │
│  │                                                            │   │
│  │  📋 warehouses                                            │   │
│  │     - id, name, code                                      │   │
│  │                                                            │   │
│  │  📋 stock_balances                                        │   │
│  │     - id, batch_id, warehouse_id, quantity               │   │
│  │                                                            │   │
│  │  + 15+ other tables (unchanged)                           │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagrams

### 1. Expiry Report Data Flow

```
User Action:
   Click "Expiry Report" in sidebar
         ▼
   Navigate to /expiry-report
         ▼
┌─ ExpiryReportPage.jsx
│  • Renders form with filters (days, warehouse)
│  • User selects filter options
│  • Clicks "View Report" button
         ▼
   Call reportService.getExpiryReport({
       days: 30,
       warehouse_id: 2
   })
         ▼
┌─ reportService.js
│  • Makes API call:
│    GET /api/v1/reports/expiry?days=30&warehouse_id=2
         ▼
┌─ Axios HTTP Request + JWT Auth
         ▼
┌─ ReportController::expiryReport()
│  • Validates request params
│  • Calls ReportService::getExpiryReport()
         ▼
┌─ ReportService::getExpiryReport()
│  • Builds SQL query:
│    SELECT b.*, i.*, DATEDIFF(b.exp_date, CURDATE()) as days_until_expiry
│    FROM batches b
│    JOIN items i ON b.item_id = i.id
│    WHERE exp_date <= CURDATE() + INTERVAL ? DAY
│    ORDER BY exp_date ASC
│  • Applies CASE statement for status:
│    CASE WHEN days < 0 THEN 'Expired'
│         WHEN days <= 7 THEN 'Critical'
│         WHEN days <= 14 THEN 'Urgent'
│         ELSE 'Warning'
│    END
│  • Returns array of batches with status
         ▼
┌─ Database Query Execution
│  • MySQL processes query
│  • Returns results with calculated fields
         ▼
┌─ ReportController returns JSON response
│  {
│    "success": true,
│    "data": [
│      {
│        "batch_number": "BATCH001",
│        "sku": "SKU123",
│        "item_name": "Widget A",
│        "exp_date": "2025-02-15",
│        "mfg_date": "2024-02-15",
│        "days_until_expiry": 12,
│        "status": "Urgent",
│        "quantity": 100,
│        "warehouse_name": "WH-Main"
│      },
│      ...
│    ]
│  }
         ▼
┌─ reportService.js receives response
│  • Returns promise with data
         ▼
┌─ ExpiryReportPage.jsx receives data
│  • Populates table with results
│  • Applies color-coding based on status
│  • Shows data in DataGrid/Table
         ▼
User sees:
   Table with expiring batches
   - Color-coded by status
   - Sortable columns
   - PDF export option
   - Print option
```

### 2. Supplier Performance Data Flow

```
User Action:
   Click "Supplier Performance" in sidebar
         ▼
   Navigate to /supplier-performance
         ▼
┌─ SupplierPerformancePage.jsx
│  • Renders form with period filter (1, 3, 6, 12 months)
│  • User selects period
│  • Clicks "View Report" button
         ▼
   Call reportService.getSupplierPerformance({
       months: 3
   })
         ▼
┌─ reportService.js
│  • Makes API call:
│    GET /api/v1/reports/supplier-performance?months=3
         ▼
┌─ Axios HTTP Request + JWT Auth
         ▼
┌─ ReportController::supplierPerformance()
│  • Validates request params (months: 1-12)
│  • Calls ReportService::getSupplierPerformance()
         ▼
┌─ ReportService::getSupplierPerformance()
│  • Builds complex SQL query with LEFT JOINs:
│    SELECT s.name_en,
│           COUNT(DISTINCT po.id) as total_orders,
│           COUNT(DISTINCT poi.item_id) as unique_items,
│           SUM(poi.line_total) as total_amount,
│           AVG(DATEDIFF(NOW(), po.created_at)) as avg_days_to_delivery,
│           SUM(CASE WHEN po.status='approved' THEN 1 ELSE 0 END) as completed_orders,
│           (completed_orders / total_orders * 100) as completion_rate
│    FROM suppliers s
│    LEFT JOIN purchase_orders po ON s.id = po.supplier_id
│    LEFT JOIN purchase_order_items poi ON po.id = poi.po_id
│    WHERE po.created_at >= DATE_SUB(NOW(), INTERVAL ? MONTH)
│    GROUP BY s.id
│    ORDER BY total_amount DESC
│  • Calculates star_rating from completion_rate
│  • Returns array of supplier metrics
         ▼
┌─ Database Query Execution
│  • MySQL processes complex JOINs
│  • Aggregates data per supplier
│  • Returns results with calculations
         ▼
┌─ ReportController returns JSON response
│  {
│    "success": true,
│    "data": [
│      {
│        "supplier_name": "Supplier A",
│        "contact_person": "John Doe",
│        "phone": "123-456-7890",
│        "total_orders": 15,
│        "unique_items": 8,
│        "total_amount": 45000,
│        "avg_days_to_delivery": 5,
│        "completed_orders": 12,
│        "completion_rate": 80,
│        "star_rating": 4
│      },
│      ...
│    ]
│  }
         ▼
┌─ reportService.js receives response
│  • Returns promise with data
         ▼
┌─ SupplierPerformancePage.jsx receives data
│  • Populates table with results
│  • Renders star ratings
│  • Colors completion rate chips
│  • Shows data in DataGrid/Table
         ▼
User sees:
   Table with supplier metrics
   - Completion rates with color coding
   - Star ratings (1-5 stars)
   - Financial metrics
   - Delivery performance
   - PDF export option
   - Print option
```

### 3. Barcode Scanner Flow (After Integration)

```
User Action:
   Opens form (GRN, Stock Adjustment, Stock Transfer)
   Form initializes with useBarcodeScan hook
         ▼
┌─ useBarcodeScan.js
│  • Attaches keydown event listener to document
│  • Listens for keyboard input
│  • Builds character buffer as keys arrive
         ▼
Scanner/User scans barcode:
   Barcode Scanner sends: "SKU123456\n" (100+ chars/sec)
         ▼
┌─ useBarcodeScan detects input
│  • Receives keydown events rapidly
│  • Builds: "S" → "SK" → "SKU" → ... → "SKU123456"
│  • On ENTER key: triggers callback with complete barcode
│  • Timeout < 100ms between characters
│  • Recognized as SCANNER INPUT (not normal typing)
         ▼
   Callback function invoked:
   handleBarcodeScanned("SKU123456")
         ▼
┌─ Form handler processes barcode
│  • Searches items by SKU: SKU123456
│  • Finds item record from inventory
│  • Adds item to form
│  • Increments quantity if already added
│  • Shows toast notification: "✓ Item Added"
         ▼
BarcodeScannerStatus component shows:
   • Scanning indicator (blue, with animation)
   • Last scanned code display
   • Success confirmation (green alert)
         ▼
User continues:
   • Scan next barcode → Repeats
   • Press ESC → Clear current scan
   • Click "Manual Entry" → BarcodeScanDialog opens
   • Fallback: Manual entry in dialog if scanner unavailable
         ▼
Form submission:
   User clicks "Submit" → Form submitted with all scanned items
```

---

## Component Hierarchy

```
App.jsx
├── ProtectedRoute wrapper
├── AppShell (Layout)
│   ├── Sidebar Navigation
│   │   ├── Dashboard
│   │   ├── Inventory Management
│   │   ├── Purchase Management
│   │   ├── Sales Management
│   │   ├── Reports & Analytics ← NEW SECTION
│   │   │   ├── Expiry Report ← NEW
│   │   │   └── Supplier Performance ← NEW
│   │   └── Settings
│   │
│   └── Main Content Area
│       ├── ExpiryReportPage ← NEW
│       │   ├── Filters (days, warehouse)
│       │   ├── DataGrid/Table
│       │   ├── PDF Export button
│       │   └── Print button
│       │
│       ├── SupplierPerformancePage ← NEW
│       │   ├── Filters (period)
│       │   ├── DataGrid/Table
│       │   ├── Star ratings
│       │   ├── PDF Export button
│       │   └── Print button
│       │
│       ├── GrnFormPage (with ← TO BE UPDATED
│       │   ├── useBarcodeScan hook ← ADD THIS
│       │   ├── BarcodeScannerStatus ← ADD THIS
│       │   └── BarcodeScanDialog ← ADD THIS
│       │
│       ├── StockAdjustmentFormPage (with ← TO BE UPDATED
│       │   ├── useBarcodeScan hook ← ADD THIS
│       │   ├── BarcodeScannerStatus ← ADD THIS
│       │   └── BarcodeScanDialog ← ADD THIS
│       │
│       └── ... other existing pages
```

---

## Status Color Coding

### Expiry Report Status Colors

| Status | Color | Days Until Expiry | Badge |
|--------|-------|------------------|-------|
| Expired | 🔴 Red | < 0 days | Expired label |
| Critical | 🟠 Orange | ≤ 7 days | Critical badge |
| Urgent | 🟠 Orange | 8-14 days | Urgent badge |
| Warning | 🟡 Yellow | > 14 days | Warning badge |

### Supplier Completion Rate Colors

| Range | Color | Chip Style |
|-------|-------|-----------|
| ≥ 80% | 🟢 Green | Success chip |
| 60-79% | 🟡 Yellow | Warning chip |
| < 60% | 🔴 Red | Error chip |

### Star Rating Scale

| Stars | Completion Rate | Color |
|-------|-----------------|-------|
| ⭐⭐⭐⭐⭐ | 90-100% | Gold |
| ⭐⭐⭐⭐ | 75-89% | Gold |
| ⭐⭐⭐ | 60-74% | Silver |
| ⭐⭐ | 40-59% | Gray |
| ⭐ | < 40% | Red |

---

## File Structure Changes

```
frontend/
├── src/
│   ├── pages/
│   │   ├── ExpiryReportPage.jsx ← NEW (178 lines)
│   │   ├── SupplierPerformancePage.jsx ← NEW (254 lines)
│   │   ├── GrnFormPage.jsx (TO UPDATE - add barcode scanner)
│   │   ├── StockAdjustmentFormPage.jsx (TO UPDATE - add barcode scanner)
│   │   └── ... 32 other pages
│   │
│   ├── components/
│   │   ├── BarcodeScannerUI.jsx ← NEW (88 lines)
│   │   │   ├── BarcodeScannerStatus
│   │   │   └── BarcodeScanDialog
│   │   └── ... 44 other components
│   │
│   ├── hooks/
│   │   ├── useBarcodeScan.js ← NEW (65 lines)
│   │   └── ... 8 other hooks
│   │
│   ├── services/
│   │   ├── reportService.js ← UPDATED (+2 methods)
│   │   └── ... 6 other services
│   │
│   ├── app.jsx ← UPDATED (+imports, +routes)
│   ├── main.jsx
│   └── index.html
│
└── public/

backend/
├── app/
│   ├── Services/
│   │   ├── ReportService.php ← UPDATED (+2 methods)
│   │   └── ... 8 other services
│   │
│   ├── Http/
│   │   └── Controllers/
│   │       ├── ReportController.php ← UPDATED (+2 endpoints)
│   │       └── ... 10 other controllers
│   │
│   ├── Models/
│   │   └── ... 20 models (unchanged)
│   │
│   └── Providers/
│       └── ... 4 providers
│
├── routes/
│   ├── api.php ← UPDATED (+2 routes)
│   └── web.php
│
└── database/
    └── migrations/ (no new migrations)
```

---

## API Endpoint Details

### Endpoint 1: Get Expiry Report

```
Endpoint: GET /api/v1/reports/expiry
Method:   GET
Auth:     Required (Bearer Token)

Query Parameters:
  - days (integer, optional, default=30)
    Valid values: 7, 14, 30, 60, 90
    
  - warehouse_id (integer, optional)
    If provided, filters to specific warehouse

Example Request:
  GET /api/v1/reports/expiry?days=30&warehouse_id=2
  Headers: Authorization: Bearer {token}

Success Response (200):
  {
    "success": true,
    "data": [
      {
        "id": 1,
        "batch_number": "BATCH001",
        "sku": "SKU123",
        "item_name": "Widget A",
        "mfg_date": "2024-02-15T00:00:00.000000Z",
        "exp_date": "2025-02-15T00:00:00.000000Z",
        "days_until_expiry": 12,
        "quantity": 100,
        "warehouse_name": "Main Warehouse",
        "status": "Urgent"
      },
      ...
    ]
  }

Error Response (400):
  {
    "success": false,
    "message": "Invalid days parameter"
  }
```

### Endpoint 2: Get Supplier Performance

```
Endpoint: GET /api/v1/reports/supplier-performance
Method:   GET
Auth:     Required (Bearer Token)

Query Parameters:
  - months (integer, optional, default=3)
    Valid values: 1, 3, 6, 12

Example Request:
  GET /api/v1/reports/supplier-performance?months=3
  Headers: Authorization: Bearer {token}

Success Response (200):
  {
    "success": true,
    "data": [
      {
        "id": 1,
        "supplier_name": "Supplier A",
        "contact_person": "John Doe",
        "phone": "123-456-7890",
        "total_orders": 15,
        "unique_items": 8,
        "total_amount": 45000.50,
        "avg_days_to_delivery": 5,
        "completed_orders": 12,
        "completion_rate": 80,
        "star_rating": 4
      },
      ...
    ]
  }

Error Response (400):
  {
    "success": false,
    "message": "Invalid months parameter"
  }
```

---

## Integration Checklist for Barcode Scanner

- [ ] Import `useBarcodeScan` hook into GrnFormPage.jsx
- [ ] Create `handleBarcodeScanned` callback in GrnFormPage
- [ ] Add `BarcodeScannerStatus` component to GrnFormPage
- [ ] Add `BarcodeScanDialog` component to GrnFormPage
- [ ] Test with scanner device on GRN form
- [ ] Repeat steps 1-5 for StockAdjustmentFormPage.jsx
- [ ] Repeat steps 1-5 for StockTransferPage.jsx
- [ ] Create user documentation
- [ ] Test with real-world scanner hardware
- [ ] Gather feedback from warehouse staff

---

**Diagram Version:** 1.0  
**Last Updated:** 2026-02-03  
**Status:** Complete (3 of 4 features implemented)
