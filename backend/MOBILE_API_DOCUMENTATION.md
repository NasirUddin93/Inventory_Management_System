# Inventory Management System - Mobile API Documentation

## ✅ API Status: PRODUCTION READY

The backend API is fully configured and ready for mobile app development (iOS, Android, React Native, Flutter, etc.)

---

## 📋 API Base Configuration

```
Base URL: http://localhost:8000/api/v1
Protocol: RESTful JSON API
Authentication: Bearer Token (Sanctum)
CORS: Enabled for mobile clients
```

### CORS Configuration
- ✅ Supports credentials
- ✅ Allows: GET, POST, PUT, DELETE, PATCH, OPTIONS
- ✅ Client origins can be added to `config/cors.php`

---

## 🔐 Authentication

### POST `/auth/login`
**Public endpoint** - No authentication required

**Request:**
```json
{
  "email": "admin@example.com",
  "password": "password"
}
```

**Response (200):**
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
      "roles": ["admin"],
      "permissions": ["create_item", "edit_item", "delete_item", ...]
    },
    "token": "1|abc123def456xyz..."
  }
}
```

### POST `/auth/logout`
**Requires:** Bearer Token

**Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

### GET `/auth/me`
**Requires:** Bearer Token

Get current authenticated user details.

---

## 📦 Master Data APIs

All master data endpoints are **fully CRUD** and **company-scoped**.

### Items
- `GET /items` - List all items
- `POST /items` - Create item
- `GET /items/{id}` - Get item details
- `PUT /items/{id}` - Update item
- `DELETE /items/{id}` - Delete item

**Required fields for creation:** `sku, name_en, category_id, uom_id`

### Categories
- `GET /categories` - List categories
- `POST /categories` - Create category
- `GET /categories/{id}` - Get category
- `PUT /categories/{id}` - Update category
- `DELETE /categories/{id}` - Delete category

**Required:** `name_en`

### Warehouses
- `GET /warehouses` - List warehouses
- `POST /warehouses` - Create warehouse
- `GET /warehouses/{id}` - Get warehouse
- `PUT /warehouses/{id}` - Update warehouse
- `DELETE /warehouses/{id}` - Delete warehouse

**Required:** `code, name_en`

### Suppliers
- `GET /suppliers` - List suppliers
- `POST /suppliers` - Create supplier
- `GET /suppliers/{id}` - Get supplier
- `PUT /suppliers/{id}` - Update supplier
- `DELETE /suppliers/{id}` - Delete supplier

**Required:** `code, name_en`

### Customers
- `GET /customers` - List customers
- `POST /customers` - Create customer
- `GET /customers/{id}` - Get customer
- `PUT /customers/{id}` - Update customer
- `DELETE /customers/{id}` - Delete customer

**Required:** `name_en`

### Users
- `GET /users` - List users
- `POST /users` - Create user
- `GET /users/{id}` - Get user
- `PUT /users/{id}` - Update user
- `DELETE /users/{id}` - Delete user

**Required for creation:** `name, email, password`

---

## 📋 Purchase Management APIs

### Purchase Orders
- `GET /purchase-orders` - List all POs
- `POST /purchase-orders` - Create PO
- `GET /purchase-orders/{id}` - Get PO details
- `PUT /purchase-orders/{id}` - Update PO
- `DELETE /purchase-orders/{id}` - Delete PO
- `POST /purchase-orders/{id}/approve` - Approve PO

**Status:** Draft → Approved → Received

### Goods Receive Notes (GRN)
- `GET /goods-receive-notes` - List GRNs
- `POST /goods-receive-notes` - Create GRN
- `GET /goods-receive-notes/{id}` - Get GRN
- `PUT /goods-receive-notes/{id}` - Update GRN
- `DELETE /goods-receive-notes/{id}` - Delete GRN
- `POST /goods-receive-notes/{id}/approve` - Approve GRN
- `POST /goods-receive-notes/{id}/receive-item` - Receive item in GRN

---

## 🛒 Sales Management APIs

### Sales Orders
- `GET /sales-orders` - List all SOs
- `POST /sales-orders` - Create SO
- `GET /sales-orders/{id}` - Get SO details
- `PUT /sales-orders/{id}` - Update SO
- `DELETE /sales-orders/{id}` - Delete SO
- `POST /sales-orders/{id}/confirm` - Confirm SO

### Delivery Notes
- `GET /delivery-notes` - List delivery notes
- `POST /delivery-notes` - Create delivery note
- `GET /delivery-notes/{id}` - Get delivery note
- `PUT /delivery-notes/{id}` - Update delivery note
- `DELETE /delivery-notes/{id}` - Delete delivery note
- `POST /delivery-notes/{id}/pack-item` - Pack item for delivery
- `POST /delivery-notes/{id}/approve` - Approve delivery note

---

## 📊 Inventory Management APIs

### Stock Balance
- `GET /stock-balances` - List stock across all warehouses
- `GET /stock-balances/{id}` - Get stock details
- `GET /stock-balances/warehouse/{warehouse_id}` - Get stock by warehouse
- `GET /stock-balances/item/{item_id}` - Get stock by item
- `GET /stock/available/{item_id}` - Get available quantity (not reserved)

### Stock Transfers
- `GET /stock-transfers` - List transfers
- `POST /stock-transfers` - Create transfer
- `GET /stock-transfers/{id}` - Get transfer
- `PUT /stock-transfers/{id}` - Update transfer
- `DELETE /stock-transfers/{id}` - Delete transfer
- `POST /stock-transfers/{id}/add-item` - Add item to transfer
- `POST /stock-transfers/{id}/ship` - Mark transfer as shipped
- `POST /stock-transfers/{id}/receive` - Mark transfer as received

### Stock Adjustments
- `GET /stock-adjustments` - List adjustments
- `POST /stock-adjustments` - Create adjustment
- `GET /stock-adjustments/{id}` - Get adjustment
- `PUT /stock-adjustments/{id}` - Update adjustment
- `DELETE /stock-adjustments/{id}` - Delete adjustment
- `POST /stock-adjustments/{id}/add-item` - Add item to adjustment
- `POST /stock-adjustments/{id}/approve` - Approve adjustment
- `GET /stock-adjustments/{id}/variances` - Get variance details

---

## 📈 Reports APIs

### All Reports
**Requires:** Bearer Token

- `GET /reports/stock-summary` - Stock summary by item/warehouse
- `GET /reports/stock-by-warehouse` - Warehouse-wise stock analysis
- `GET /reports/low-stock` - Items below reorder level
- `GET /reports/stock-movement` - Stock movement history
- `GET /reports/purchase-analytics` - Purchase data analytics
- `GET /reports/sales-analytics` - Sales data analytics
- `GET /reports/vat-summary` - VAT/Tax summary
- `GET /reports/inventory-valuation` - Inventory value calculation
- `GET /reports/dashboard-kpis` - Key performance indicators

---

## 📊 Dashboard APIs

**Public endpoints** - No authentication required initially

- `GET /dashboard/stats` - Overview statistics
- `GET /dashboard/recent-transactions` - Recent PO/SO activity
- `GET /dashboard/warehouse-stock` - Warehouse distribution
- `GET /dashboard/low-stock-items` - Low stock alerts

---

## ⚙️ Settings APIs

### Settings
- `GET /settings` - Get company profile & system settings
- `PUT /settings/company` - Update company profile
- `PUT /settings/system` - Update system settings

---

## 🏥 Health Check

### GET `/health`
**Public endpoint** - Check API availability

**Response:**
```json
{
  "status": "ok"
}
```

---

## 📌 Standard Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // response data here
  }
}
```

### Error Response (4xx)
```json
{
  "success": false,
  "message": "Error description",
  "data": null
}
```

### Validation Error Response (422)
```json
{
  "message": "Validation failed",
  "errors": {
    "email": ["Email is required"],
    "password": ["Password must be at least 6 characters"]
  }
}
```

---

## 🔑 Authentication Header

All protected endpoints require:
```
Authorization: Bearer <token_from_login>
Content-Type: application/json
```

**Example:**
```bash
curl -X GET http://localhost:8000/api/v1/warehouses \
  -H "Authorization: Bearer 1|abc123def456xyz..." \
  -H "Content-Type: application/json"
```

---

## 🚀 Mobile Implementation Guide

### 1. Setup API Client
```javascript
// React Native / Flutter example
const API_BASE_URL = 'http://localhost:8000/api/v1';

async function login(email, password) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  
  const json = await response.json();
  if (json.success) {
    // Save token to device storage (AsyncStorage/SharedPreferences)
    await storage.setItem('auth_token', json.data.token);
    return json.data.user;
  }
}
```

### 2. Add Token to Requests
```javascript
async function getWarehouses(token) {
  const response = await fetch(`${API_BASE_URL}/warehouses`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  
  return await response.json();
}
```

### 3. Handle 401 Errors
```javascript
if (response.status === 401) {
  // Token expired or invalid
  // Clear stored token and redirect to login
  await storage.removeItem('auth_token');
  // Navigate to login screen
}
```

---

## 📱 Recommended Mobile Frameworks

- **React Native** - JavaScript
- **Flutter** - Dart
- **Ionic** - Angular/React/Vue
- **NativeScript** - JavaScript
- **Swift/Kotlin** - Native iOS/Android

All support REST API calls and Bearer token authentication.

---

## ✅ Mobile App Readiness Checklist

- ✅ RESTful API with standard HTTP methods
- ✅ JSON request/response format
- ✅ Bearer token authentication (Sanctum)
- ✅ CORS configured for mobile clients
- ✅ Company-scoped multi-tenancy
- ✅ Input validation on all endpoints
- ✅ Standardized error responses
- ✅ 60+ API endpoints covering all business operations
- ✅ Role-based access control ready
- ✅ Rate limiting ready (can be configured)

---

## 🔒 Security Notes

1. **Always use HTTPS** in production (not HTTP)
2. **Store tokens securely** in device's secure storage
3. **Implement token refresh** mechanism
4. **Validate all inputs** on client side
5. **Handle 401/403** errors gracefully
6. **Add request timeouts** to prevent hangs
7. **Encrypt sensitive data** at rest on device

---

## 📞 API Testing

Use Postman/Insomnia collection: `Postman_Collection.json` in project root

---

**API is 100% ready for mobile app development! 🚀**
