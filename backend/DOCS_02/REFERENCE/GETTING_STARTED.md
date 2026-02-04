# 🚀 Getting Started Guide - Phase 4 Implementation

## ✅ Pre-Deployment Checklist

### 1. Environment Configuration

**File**: `.env`
```env
APP_NAME="Inventory Management System"
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=inventory_ims
DB_USERNAME=root
DB_PASSWORD=

SANCTUM_STATEFUL_DOMAINS=localhost:3000,localhost:5173
SANCTUM_SECRET=your-secret-key

CACHE_DRIVER=redis
QUEUE_CONNECTION=database
SESSION_DRIVER=cookie
```

### 2. Database Setup

```bash
# Create database
mysql -u root -p
CREATE DATABASE inventory_ims CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;

# Run migrations
php artisan migrate

# Run seeders
php artisan db:seed
```

### 3. Verify Installation

```bash
# Check database tables
php artisan tinker
>>> DB::table('companies')->count()
=> 1

>>> DB::table('permissions')->count()
=> 20

>>> DB::table('users')->count()
=> 2
```

### 4. Start Services

```bash
# Terminal 1: Laravel backend
php artisan serve

# Terminal 2: Vite frontend dev server
npm run dev

# Terminal 3 (optional): Queue worker
php artisan queue:work
```

---

## 📋 File Organization

### Models Location
```
app/Models/
├── Company.php (1)
├── Role.php, Permission.php, User.php (3)
├── Master data models (5)
├── Partner models (3)
├── Inventory models (2)
├── Stock models (2)
├── Purchase flow models (7)
├── Sales flow models (7)
├── Transfer models (2)
└── Audit models (3)
```

### Services Location
```
app/Services/
├── StatusService.php
├── PricingService.php
├── StockService.php
├── PurchaseService.php
├── SalesService.php
├── TransferService.php
└── AuditService.php
```

### Controllers Location
```
app/Http/Controllers/Api/
├── PurchaseOrderController.php
├── SalesOrderController.php
├── GoodsReceiveNoteController.php
└── StockBalanceController.php
```

### Requests Location
```
app/Http/Requests/
├── StorePurchaseOrderRequest.php
├── AddPurchaseOrderItemRequest.php
├── StoreSalesOrderRequest.php
├── AddSalesOrderItemRequest.php
├── StoreGoodsReceiveNoteRequest.php
├── ReceiveGrnItemRequest.php
└── StoreStockAdjustmentRequest.php
```

---

## 🧪 Testing the API

### 1. Authentication Test

```bash
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password"
  }'

# Response:
# {
#   "token": "1|abc123...",
#   "user": {...}
# }
```

### 2. Create Purchase Order Test

```bash
TOKEN="your-token-here"

curl -X POST http://localhost:8000/api/v1/purchase-orders \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "supplier_id": 1,
    "warehouse_id": 1,
    "po_number": "TEST-PO-001",
    "currency": "BDT",
    "notes": "Test purchase order"
  }'

# Response:
# {
#   "success": true,
#   "message": "Purchase Order created successfully",
#   "data": {
#     "id": 1,
#     "po_number": "TEST-PO-001",
#     "status": "draft",
#     ...
#   }
# }
```

### 3. Get Stock Balance Test

```bash
curl -X GET http://localhost:8000/api/v1/stock-balances \
  -H "Authorization: Bearer $TOKEN"
```

### 4. Using Postman

1. **Import**: Create Postman collection with base URL: `http://localhost:8000/api/v1`
2. **Auth**: Set `Authorization` header to `Bearer {token}`
3. **Variables**: Set `{{base_url}}` and `{{token}}`
4. **Requests**: Use provided endpoint examples

---

## 🔧 Configuration Files

### config/sanctum.php
```php
'stateful' => explode(',', env('SANCTUM_STATEFUL_DOMAINS', 'localhost,127.0.0.1,::1')),
'middleware' => ['verify_csrf_token', 'encrypt_cookies'],
'expiration' => null,
```

### config/database.php
```php
'mysql' => [
    'driver' => 'mysql',
    'host' => env('DB_HOST', '127.0.0.1'),
    'port' => env('DB_PORT', 3306),
    'database' => env('DB_DATABASE', 'forge'),
    'username' => env('DB_USERNAME', 'forge'),
    'password' => env('DB_PASSWORD', ''),
    'charset' => 'utf8mb4',
    'collation' => 'utf8mb4_unicode_ci',
],
```

---

## 📚 API Documentation

### Purchase Orders

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| GET | /purchase-orders | ✅ | List POs |
| POST | /purchase-orders | ✅ | Create PO |
| GET | /purchase-orders/{id} | ✅ | Show PO |
| PUT | /purchase-orders/{id} | ✅ | Update PO |
| POST | /purchase-orders/{id}/approve | ✅ | Approve PO |
| DELETE | /purchase-orders/{id} | ✅ | Delete PO |

### Sales Orders

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| GET | /sales-orders | ✅ | List SOs |
| POST | /sales-orders | ✅ | Create SO |
| GET | /sales-orders/{id} | ✅ | Show SO |
| PUT | /sales-orders/{id} | ✅ | Update SO |
| POST | /sales-orders/{id}/confirm | ✅ | Confirm SO |
| DELETE | /sales-orders/{id} | ✅ | Delete SO |

### Goods Receive Notes

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| GET | /goods-receive-notes | ✅ | List GRNs |
| POST | /goods-receive-notes | ✅ | Create GRN |
| GET | /goods-receive-notes/{id} | ✅ | Show GRN |
| POST | /goods-receive-notes/{id}/approve | ✅ | Approve GRN |
| POST | /goods-receive-notes/{id}/receive-item | ✅ | Add received item |

### Stock Balance

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| GET | /stock-balances | ✅ | List balances |
| GET | /stock-balances/{id} | ✅ | Show balance |
| GET | /stock-balances/warehouse/{id} | ✅ | Warehouse stock |
| GET | /stock-balances/item/{id} | ✅ | Item stock |
| GET | /stock/available/{id} | ✅ | Check availability |

---

## 🛡️ Authorization

All endpoints require Sanctum authentication token.

### Get Token
```php
// Login
POST /auth/login
{
  "email": "admin@example.com",
  "password": "password"
}
```

### Use Token
```bash
# In Authorization header
Authorization: Bearer {token}

# Or in request
?api_token={token}
```

### Permissions
Each operation checks user permissions:
- `purchase.create`, `purchase.approve`, etc.
- `sales.create`, `sales.confirm`, etc.
- `stock.view`, `stock.adjust`, etc.

---

## 🔍 Troubleshooting

### Issue: "Token not provided"
**Solution**: Add Authorization header
```bash
-H "Authorization: Bearer your-token-here"
```

### Issue: "Validation failed"
**Solution**: Check error response for missing/invalid fields
```json
{
  "success": false,
  "errors": {
    "field_name": ["error message"]
  }
}
```

### Issue: "Cannot find model"
**Solution**: Verify database seeding ran successfully
```bash
php artisan db:seed
```

### Issue: "Company mismatch"
**Solution**: Ensure user belongs to company of resource being accessed
```php
// Automatic in queries
PurchaseOrder::where('company_id', auth()->user()->company_id)
```

### Issue: CORS error
**Solution**: Configure SANCTUM_STATEFUL_DOMAINS in .env
```env
SANCTUM_STATEFUL_DOMAINS=localhost:3000,localhost:5173
```

---

## 🎓 Example Workflows

### Complete Purchase Order Process

```bash
# 1. Create PO
TOKEN=$(curl -s -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password"}' | jq -r '.token')

PO=$(curl -s -X POST http://localhost:8000/api/v1/purchase-orders \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "supplier_id": 1,
    "warehouse_id": 1,
    "po_number": "PO-2026-001",
    "currency": "BDT"
  }' | jq -r '.data.id')

echo "Created PO: $PO"

# 2. Approve PO
curl -s -X POST http://localhost:8000/api/v1/purchase-orders/$PO/approve \
  -H "Authorization: Bearer $TOKEN" \
  | jq '.data.status'

# 3. Create GRN
GRN=$(curl -s -X POST http://localhost:8000/api/v1/goods-receive-notes \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"po_id\": $PO,
    \"grn_number\": \"GRN-2026-001\",
    \"received_by\": \"John Doe\"
  }" | jq -r '.data.id')

echo "Created GRN: $GRN"

# 4. Receive item
curl -s -X POST http://localhost:8000/api/v1/goods-receive-notes/$GRN/receive-item \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "po_item_id": 1,
    "item_id": 1,
    "batch_id": 1,
    "quantity_received": 100,
    "unit_cost": 250
  }' | jq '.success'

echo "Item received - check stock balance"
```

---

## 📊 Monitoring & Logging

### Enable Debug Logging
```env
APP_DEBUG=true
LOG_CHANNEL=stack
LOG_LEVEL=debug
```

### View Logs
```bash
# Real-time logs
tail -f storage/logs/laravel.log

# Last 50 lines
tail -50 storage/logs/laravel.log
```

### Database Queries
```php
// Enable query logging
DB::enableQueryLog();

// Get queries
$queries = DB::getQueryLog();
dd($queries);
```

---

## 🚀 Production Deployment

### Before Going Live
- [ ] Set `APP_DEBUG=false`
- [ ] Set `APP_ENV=production`
- [ ] Configure HTTPS
- [ ] Set `DB_PASSWORD` securely
- [ ] Configure Redis for caching
- [ ] Set up queue workers
- [ ] Configure error monitoring (Sentry, etc.)
- [ ] Backup database regularly

### Deployment Commands
```bash
# Update dependencies
composer install --no-dev

# Run migrations
php artisan migrate --force

# Seed data
php artisan db:seed

# Cache configuration
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Restart queue workers
supervisorctl restart all
```

---

## 📞 Support

For issues or questions:
1. Check IMPLEMENTATION_GUIDE.md
2. Review API documentation
3. Check database seeding completed
4. Verify all models exist in app/Models/
5. Confirm all services in app/Services/

---

**Last Updated**: 2026-02-02  
**Version**: 4.0 (Phase 4)  
**Status**: Ready for integration testing
