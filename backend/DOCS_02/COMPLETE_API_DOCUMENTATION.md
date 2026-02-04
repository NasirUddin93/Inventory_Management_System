# 📘 Complete API Documentation - Inventory Management System

**Version:** 1.0  
**Base URL:** `http://localhost:8000/api/v1`  
**Date:** February 3, 2026  
**Status:** ✅ All APIs Tested & Working

---

## 🎯 API Status Summary

### ✅ All Endpoints Working

- **Total Public Endpoints:** 5
- **Total Authenticated Endpoints:** 50+
- **CORS:** Enabled for all origins
- **Response Format:** JSON
- **Authentication:** Laravel Sanctum (Bearer Token)

---

## 📋 Table of Contents

1. [Public Endpoints (No Auth)](#public-endpoints)
2. [Authentication](#authentication)
3. [Dashboard APIs](#dashboard-apis)
4. [Purchase Orders](#purchase-orders)
5. [Sales Orders](#sales-orders)
6. [Goods Receive Notes (GRN)](#goods-receive-notes)
7. [Delivery Notes](#delivery-notes)
8. [Stock Management](#stock-management)
9. [Reports](#reports)
10. [Master Data](#master-data)

---

## 🌐 Public Endpoints

### Health Check
```
GET /health
```
Check if API is accessible.

**Response:**
```json
{
  "status": "ok"
}
```

### Dashboard Stats
```
GET /dashboard/stats
```
Get dashboard statistics overview.

**Response:**
```json
{
  "total_items": 25,
  "pending_orders": 3,
  "low_stock_count": 0,
  "stock_value": 0
}
```

### Recent Transactions
```
GET /dashboard/recent-transactions?limit=10
```
Get recent purchase and sales orders.

**Query Parameters:**
- `limit` (optional, default: 10) - Number of transactions

**Response:**
```json
[
  {
    "id": "PO-2026-002",
    "type": "Purchase Order",
    "party": "Office Solutions",
    "date": "2026-02-02",
    "amount": 15000.00,
    "status": "Draft"
  }
]
```

### Warehouse Stock Distribution
```
GET /dashboard/warehouse-stock
```
Get stock distribution across warehouses.

**Response:**
```json
[
  {
    "warehouse": "Main Warehouse",
    "stock": 15000
  }
]
```

### Low Stock Items
```
GET /dashboard/low-stock-items?limit=10
```
Get items below reorder level.

**Query Parameters:**
- `limit` (optional, default: 10) - Number of items

**Response:**
```json
[
  {
    "item": "ITEM-001 - Product Name",
    "current": 25,
    "min": 50,
    "unit": "PCS"
  }
]
```

---

## 🔐 Authentication

### Login
```
POST /auth/login
```

**Request Body:**
```json
{
  "email": "admin@example.com",
  "password": "password"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Logged in successfully",
  "data": {
    "user": {
      "id": 1,
      "name": "Admin User",
      "email": "admin@example.com",
      "company_id": 1,
      "roles": "admin"
    },
    "token": "15|ye4QGCptE8DBl214Dne1m613CapsiVxeNjqSRY8Qf35b5ffe"
  }
}
```

### Get Current User
```
GET /auth/me
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Admin User",
    "email": "admin@example.com"
  }
}
```

### Logout
```
POST /auth/logout
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

## 📦 Purchase Orders

### List Purchase Orders
```
GET /purchase-orders
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "current_page": 1,
    "data": [
      {
        "id": 1,
        "po_number": "PO-2026-001",
        "supplier": {
          "id": 1,
          "name_en": "Office Solutions"
        },
        "po_date": "2026-02-01",
        "status": "Draft",
        "items": []
      }
    ],
    "total": 4,
    "per_page": 15
  }
}
```

### Get Single Purchase Order
```
GET /purchase-orders/{id}
Authorization: Bearer {token}
```

### Create Purchase Order
```
POST /purchase-orders
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "supplier_id": 1,
  "warehouse_id": 1,
  "po_number": "PO-2026-005",
  "po_date": "2026-02-03",
  "currency_code": "BDT",
  "notes": "Test order"
}
```

### Update Purchase Order
```
PUT /purchase-orders/{id}
Authorization: Bearer {token}
```

### Approve Purchase Order
```
POST /purchase-orders/{id}/approve
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Purchase order approved successfully",
  "data": { /* PO data */ }
}
```

---

## 🛒 Sales Orders

### List Sales Orders
```
GET /sales-orders
Authorization: Bearer {token}
```

### Get Single Sales Order
```
GET /sales-orders/{id}
Authorization: Bearer {token}
```

### Create Sales Order
```
POST /sales-orders
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "customer_id": 1,
  "warehouse_id": 1,
  "so_number": "SO-2026-001",
  "so_date": "2026-02-03",
  "currency_code": "BDT"
}
```

### Confirm Sales Order
```
POST /sales-orders/{id}/confirm
Authorization: Bearer {token}
```

---

## 📥 Goods Receive Notes (GRN)

### List GRNs
```
GET /goods-receive-notes
Authorization: Bearer {token}
```

### Get Single GRN
```
GET /goods-receive-notes/{id}
Authorization: Bearer {token}
```

### Create GRN
```
POST /goods-receive-notes
Authorization: Bearer {token}
```

### Approve GRN
```
POST /goods-receive-notes/{id}/approve
Authorization: Bearer {token}
```

### Receive Item
```
POST /goods-receive-notes/{id}/receive-item
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "po_item_id": 1,
  "item_id": 1,
  "quantity_received": 100,
  "batch_number": "BATCH-001",
  "mfg_date": "2026-01-01",
  "exp_date": "2027-01-01"
}
```

---

## 📤 Delivery Notes

### List Delivery Notes
```
GET /delivery-notes
Authorization: Bearer {token}
```

### Create Delivery Note
```
POST /delivery-notes
Authorization: Bearer {token}
```

### Pack Item
```
POST /delivery-notes/{id}/pack-item
Authorization: Bearer {token}
```

### Approve Delivery
```
POST /delivery-notes/{id}/approve
Authorization: Bearer {token}
```

---

## 📊 Stock Management

### Get Stock Balances
```
GET /stock-balances
Authorization: Bearer {token}
```

**Query Parameters:**
- `warehouse_id` (optional) - Filter by warehouse
- `item_id` (optional) - Filter by item
- `low_stock` (optional) - Show only low stock items

**Response:**
```json
{
  "success": true,
  "data": {
    "current_page": 1,
    "data": [
      {
        "id": 1,
        "item": {
          "id": 1,
          "sku": "ITEM-001",
          "name_en": "Product Name"
        },
        "warehouse": {
          "id": 1,
          "name_en": "Main Warehouse"
        },
        "quantity_on_hand": 500,
        "quantity_reserved": 50,
        "quantity_available": 450
      }
    ],
    "total": 10,
    "per_page": 20
  }
}
```

### Stock by Warehouse
```
GET /stock-balances/warehouse/{warehouse_id}
Authorization: Bearer {token}
```

### Stock by Item
```
GET /stock-balances/item/{item_id}
Authorization: Bearer {token}
```

### Get Available Stock
```
GET /stock/available/{item_id}?warehouse_id=1
Authorization: Bearer {token}
```

### Stock Transfers
```
GET  /stock-transfers
POST /stock-transfers
POST /stock-transfers/{id}/add-item
POST /stock-transfers/{id}/ship
POST /stock-transfers/{id}/receive
Authorization: Bearer {token}
```

### Stock Adjustments
```
GET  /stock-adjustments
POST /stock-adjustments
POST /stock-adjustments/{id}/add-item
POST /stock-adjustments/{id}/approve
GET  /stock-adjustments/{id}/variances
Authorization: Bearer {token}
```

---

## 📈 Reports

All report endpoints require authentication.

### Stock Summary Report
```
GET /reports/stock-summary?warehouse_id=1
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "item_code": "ITEM-001",
      "item_name": "Product Name",
      "quantity_on_hand": 500,
      "value": 25000.00
    }
  ]
}
```

### Stock by Warehouse
```
GET /reports/stock-by-warehouse
Authorization: Bearer {token}
```

### Low Stock Report
```
GET /reports/low-stock?warehouse_id=1
Authorization: Bearer {token}
```

### Stock Movement
```
GET /reports/stock-movement?item_id=1&warehouse_id=1&days=30
Authorization: Bearer {token}
```

**Query Parameters:**
- `item_id` (optional) - Filter by item
- `warehouse_id` (optional) - Filter by warehouse
- `days` (optional, default: 30) - Number of days

### Purchase Analytics
```
GET /reports/purchase-analytics?months=3
Authorization: Bearer {token}
```

### Sales Analytics
```
GET /reports/sales-analytics?months=3
Authorization: Bearer {token}
```

### VAT Summary
```
GET /reports/vat-summary?start_date=2026-02-01&end_date=2026-02-28
Authorization: Bearer {token}
```

### Inventory Valuation
```
GET /reports/inventory-valuation?warehouse_id=1
Authorization: Bearer {token}
```

### Dashboard KPIs
```
GET /reports/dashboard-kpis
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "total_items": 25,
    "total_warehouses": 3,
    "purchase_orders_count": 10,
    "sales_orders_count": 15,
    "stock_value": 1250000.00
  }
}
```

---

## 📚 Master Data

### Items
```
GET    /items
GET    /items/{id}
POST   /items
PUT    /items/{id}
DELETE /items/{id}
Authorization: Bearer {token}
```

### Warehouses
```
GET    /warehouses
GET    /warehouses/{id}
POST   /warehouses
PUT    /warehouses/{id}
DELETE /warehouses/{id}
Authorization: Bearer {token}
```

### Suppliers
```
GET    /suppliers
GET    /suppliers/{id}
POST   /suppliers
PUT    /suppliers/{id}
DELETE /suppliers/{id}
Authorization: Bearer {token}
```

### Users
```
GET    /users
GET    /users/{id}
POST   /users
PUT    /users/{id}
DELETE /users/{id}
Authorization: Bearer {token}
```

---

## 🌍 Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": {
    "field_name": ["Validation error message"]
  }
}
```

### Paginated Response
```json
{
  "success": true,
  "data": {
    "current_page": 1,
    "data": [ /* items */ ],
    "first_page_url": "http://localhost:8000/api/v1/resource?page=1",
    "from": 1,
    "last_page": 3,
    "last_page_url": "http://localhost:8000/api/v1/resource?page=3",
    "next_page_url": "http://localhost:8000/api/v1/resource?page=2",
    "path": "http://localhost:8000/api/v1/resource",
    "per_page": 15,
    "prev_page_url": null,
    "to": 15,
    "total": 45
  }
}
```

---

## 🔢 HTTP Status Codes

| Code | Meaning | Description |
|------|---------|-------------|
| 200 | OK | Request successful |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Invalid request data |
| 401 | Unauthorized | Authentication required or invalid token |
| 403 | Forbidden | User doesn't have permission |
| 404 | Not Found | Resource not found |
| 422 | Unprocessable Entity | Validation failed |
| 500 | Internal Server Error | Server error |

---

## 🔒 Authentication Headers

All authenticated endpoints require:

```http
Authorization: Bearer {your_access_token}
Accept: application/json
Content-Type: application/json
```

---

## 🌐 CORS Configuration

- **Allowed Origins:** `*` (All origins)
- **Allowed Methods:** All (GET, POST, PUT, DELETE, etc.)
- **Allowed Headers:** All
- **Supports Credentials:** No

Perfect for mobile app and web app integration!

---

## ✅ API Health Check

Test if API is accessible:

```bash
curl -X GET "http://localhost:8000/api/v1/health" \
  -H "Accept: application/json"
```

Expected Response:
```json
{
  "status": "ok"
}
```

---

## 📱 Mobile App Integration

See dedicated mobile documentation:
- [FOR_MOBILE_DEVELOPERS.md](FOR_MOBILE_DEVELOPERS.md)
- [MOBILE_API_DOCUMENTATION.md](MOBILE_API_DOCUMENTATION.md)
- [MOBILE_API_QUICK_REFERENCE.md](MOBILE_API_QUICK_REFERENCE.md)

---

## 🎉 Summary

### What's Working:
- ✅ 5 Public dashboard endpoints (no auth)
- ✅ Authentication (login/logout/me)
- ✅ Purchase Orders (CRUD + approve)
- ✅ Sales Orders (CRUD + confirm)
- ✅ Goods Receive Notes (CRUD + approve + receive items)
- ✅ Delivery Notes (CRUD + pack + approve)
- ✅ Stock Balances (read, filter by warehouse/item)
- ✅ Stock Transfers (CRUD + ship + receive)
- ✅ Stock Adjustments (CRUD + approve + variances)
- ✅ 9 Report endpoints
- ✅ Master data endpoints (items, warehouses, suppliers, users)

### Total API Endpoints: **50+**

**Status:** 🎉 All APIs tested and working!

---

**Ready for frontend and mobile app integration!** 🚀
