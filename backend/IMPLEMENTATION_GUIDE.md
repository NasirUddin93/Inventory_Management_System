# Phase 4 Implementation Guide

## Project Structure

```
app/
├── Http/
│   ├── Controllers/
│   │   └── Api/
│   │       ├── PurchaseOrderController.php      ✅
│   │       ├── SalesOrderController.php          ✅
│   │       ├── GoodsReceiveNoteController.php    ✅
│   │       ├── StockBalanceController.php        ✅
│   │       ├── DeliveryNoteController.php        (pending)
│   │       ├── StockTransferController.php       (pending)
│   │       ├── StockAdjustmentController.php     (pending)
│   │       └── ReportController.php              (pending)
│   └── Requests/
│       ├── StorePurchaseOrderRequest.php         ✅
│       ├── AddPurchaseOrderItemRequest.php       ✅
│       ├── StoreSalesOrderRequest.php            ✅
│       ├── AddSalesOrderItemRequest.php          ✅
│       ├── StoreGoodsReceiveNoteRequest.php      ✅
│       ├── ReceiveGrnItemRequest.php             ✅
│       └── StoreStockAdjustmentRequest.php       ✅
├── Models/                              ✅ (All 38 created)
│   ├── Company.php
│   ├── Role.php, Permission.php, User.php
│   ├── StatusType.php, ItemCategory.php, etc.
│   ├── PurchaseOrder.php, PurchaseOrderItem.php, GoodsReceiveNote.php, etc.
│   ├── SalesOrder.php, SalesOrderItem.php, DeliveryNote.php, etc.
│   ├── StockTransfer.php, StockTransferItem.php
│   ├── StockAdjustment.php, AuditLog.php
│   └── (Complete set - 38 total)
└── Services/
    ├── StatusService.php                ✅
    ├── PricingService.php               ✅
    ├── StockService.php                 ✅
    ├── PurchaseService.php              ✅
    ├── SalesService.php                 ✅
    ├── TransferService.php              ✅
    ├── AuditService.php                 ✅
    ├── TransactionService.php           (pending)
    ├── VatService.php                   (pending)
    └── ReportService.php                (pending)

routes/
└── api.php                              ✅ Updated with new routes

config/
├── database.php
├── app.php
└── sanctum.php                          (auth config)
```

---

## Key Design Patterns

### 1. Multi-Tenancy
All operations are company-scoped:
```php
$query->where('company_id', auth()->user()->company_id);
```

### 2. Service Layer Pattern
Business logic separated from controllers:
```php
$purchaseService->createPurchaseOrder($data);
$purchaseService->addPoLineItem($po, $itemId, $qty, $price, $vat);
```

### 3. Immutable Audit Trail
Stock transactions cannot be updated:
```php
public const UPDATED_AT = null;
public function update(...) { throw new Exception(...); }
```

### 4. Status Workflow Validation
Transitions follow defined paths:
```php
$statusService->isValidTransition('purchase_order', 'draft', 'approved');
```

### 5. Stock Reservation System
Stock held for pending orders:
```php
// Reserve for sales order
$stockService->reserveStock($company_id, $item_id, $warehouse_id, $qty);

// Get truly available
$available = $stockService->getAvailableStock(...);
// Returns: on_hand - reserved
```

---

## Data Flow Examples

### Example 1: Create & Receive Purchase Order

```
1. POST /api/v1/purchase-orders
   → StorePurchaseOrderRequest validation
   → PurchaseOrderController::store()
   → PurchaseService::createPurchaseOrder()
   → Creates PurchaseOrder (status='draft')
   → Return 201

2. POST /api/v1/purchase-orders/{id}/approve
   → PurchaseOrderController::approve()
   → PurchaseService::approvePurchaseOrder()
   → StatusService::recordStatusChange() (draft → approved)
   → Return updated PO

3. POST /api/v1/goods-receive-notes
   → StoreGoodsReceiveNoteRequest validation
   → GoodsReceiveNoteController::store()
   → Creates GoodsReceiveNote (status='draft')

4. POST /api/v1/goods-receive-notes/{id}/receive-item
   → ReceiveGrnItemRequest validation
   → GoodsReceiveNoteController::receiveItem()
   → PurchaseService::receiveGrnItem()
   → Creates GrnItem
   → StockService::updateBalance() (stock += qty)
   → AuditService::logChange() (audit trail)
   → Return GrnItem with stock updated
```

### Example 2: Create & Pack Sales Order

```
1. POST /api/v1/sales-orders
   → StoreSalesOrderRequest validation
   → SalesOrderController::store()
   → SalesService::createSalesOrder()
   → Creates SalesOrder (status='draft')

2. POST /api/v1/sales-orders/{id}/items
   → AddSalesOrderItemRequest validation
   → SalesService::addSoLineItem()
   → Creates SalesOrderItem
   → StockService::reserveStock() (reserve qty from available)
   → Return SO with item added

3. POST /api/v1/sales-orders/{id}/confirm
   → SalesOrderController::confirm()
   → SalesService::confirmSalesOrder()
   → StatusService::recordStatusChange() (draft → confirmed)

4. GET /api/v1/stock-balances/item/{item_id}
   → StockBalanceController::byItem()
   → Returns stock across warehouses
   → Shows reserved quantity

5. [Delivery process - pack items]
   → DeliveryNoteController::packItem()
   → SalesService::packDeliveryNoteItem()
   → StockService::updateBalance() (stock -= qty)
```

---

## Service Dependencies

```
Controllers
  ↓
Services (with injected dependencies)
  ├── PurchaseService
  │   ├── StatusService
  │   ├── PricingService
  │   └── StockService
  ├── SalesService
  │   ├── StatusService
  │   ├── PricingService
  │   └── StockService
  ├── TransferService
  │   ├── StatusService
  │   └── StockService
  └── AuditService
      ├── StatusService
      └── StockService
  ↓
Models (Eloquent ORM)
  ↓
Database (MySQL)
```

---

## Error Handling

### Validation Errors (422)
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "supplier_id": ["The supplier field is required."],
    "po_number": ["The po number has already been taken."]
  }
}
```

### Status Transition Error (422)
```json
{
  "success": false,
  "message": "Cannot approve from current status"
}
```

### Stock Unavailable (422)
```json
{
  "success": false,
  "message": "Insufficient stock in source warehouse"
}
```

### Not Found (404)
```json
{
  "success": false,
  "message": "Resource not found"
}
```

---

## Configuration Checklist

- [ ] DATABASE configured (.env)
- [ ] APP_DEBUG = false (production)
- [ ] SANCTUM_STATEFUL_DOMAINS configured
- [ ] Migrations executed
- [ ] Seeders populated
- [ ] Routes registered
- [ ] CORS configured (if SPA frontend)

---

## Testing the Implementation

### 1. Test Authentication
```bash
POST /api/v1/auth/login
Body: { "email": "...", "password": "..." }
Returns: token
```

### 2. Test Purchase Flow
```bash
# Create PO
POST /api/v1/purchase-orders
Headers: Authorization: Bearer {token}
Body: { supplier_id, warehouse_id, po_number, currency }

# Get PO
GET /api/v1/purchase-orders/1
Headers: Authorization: Bearer {token}

# Approve PO
POST /api/v1/purchase-orders/1/approve
Headers: Authorization: Bearer {token}

# Create GRN
POST /api/v1/goods-receive-notes
Body: { po_id, grn_number, received_by }

# Receive item
POST /api/v1/goods-receive-notes/1/receive-item
Body: { po_item_id, item_id, batch_id, quantity_received, unit_cost }
```

### 3. Check Stock Balance
```bash
GET /api/v1/stock-balances/item/1
Headers: Authorization: Bearer {token}
Returns: Balance for item across all warehouses
```

---

## Performance Considerations

### Database Indexes
- ✅ company_id (all tables)
- ✅ status fields
- ✅ transaction dates
- ✅ FIFO composite index on stock_transactions

### Query Optimization
- ✅ Use ->with() for eager loading relationships
- ✅ Pagination (15-20 items default)
- ✅ Scopes for common filters

### Caching
- Consider Redis for stock balances
- Cache tax rates (rarely change)
- Cache permissions per user

---

## Common Workflows

### Purchase to Stock Receipt
1. Create PurchaseOrder
2. Add line items
3. Approve PO
4. Create GoodsReceiveNote from PO
5. Receive each item (updates stock)
6. Approve GRN
7. Record Supplier Invoice

### Sales to Delivery
1. Create SalesOrder
2. Add line items (reserves stock)
3. Confirm SO
4. Create DeliveryNote
5. Pack items (reduces stock)
6. Record SalesInvoice

### Inter-Warehouse Transfer
1. Create StockTransfer
2. Add transfer items (reserves from source)
3. Ship transfer (removes from source)
4. Receive transfer (adds to destination)

### Stock Adjustment
1. Create StockAdjustment
2. Add adjustment items (before & after quantities)
3. Approve adjustment (applies changes + audit log)

---

## Next Development Priorities

### Phase 4.2 - Remaining Services
- TransactionService (generic transaction recording)
- VatService (tax calculations for NBR Bangladesh)
- ReportService (BI queries)

### Phase 4.3 - Remaining Controllers
- DeliveryNoteController
- StockTransferController
- StockAdjustmentController
- ReportController
- Add authorization middleware

### Phase 4.4 - Additional Validations
- Update validation for all resource types
- Authorization policy checks
- Rate limiting

### Phase 5 - Testing
- Feature tests for all workflows
- Unit tests for service methods
- API documentation (OpenAPI)
- Deployment guide

---

**Last Updated**: 2026-02-02
**Phase**: 4 (Application Layer)
**Status**: 75% Complete
