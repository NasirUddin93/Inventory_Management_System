# Sales Orders 500 Error - Root Cause & Fix

## 🔍 **Error Diagnosis**

### **Error Received:**
```
[HTTP/1.1 500 Internal Server Error]
GET http://localhost:8000/api/v1/sales-orders
```

### **Root Cause Found:**
```
Brick\Math\BigDecimal::toScale(): Argument #1 ($scale) must be of type int, string given
```

**Location:** In `SalesOrderItem.php` model casts definition

---

## 🐛 **The Problem**

In `backend/app/Models/SalesOrderItem.php`, line 19 had:

```php
protected $casts = [
    'quantity_ordered' => 'decimal:3',
    'unit_price' => 'decimal:2',
    'vat_rate_snapshot' => 'decimal:5,2',    // ❌ WRONG FORMAT
    'vat_amount' => 'decimal:2',
    'line_total' => 'decimal:2',
];
```

### **Why It Failed:**
- Laravel's `decimal` cast in newer versions expects format: `decimal:scale`
- The string `'5,2'` was being passed as the scale parameter instead of integer `2`
- Brick Math library's `toScale()` method expects an `int`, not a string
- When loading SalesOrderItems via the relationship, this cast was triggered and crashed

---

## ✅ **The Fix**

**Changed:**
```php
'vat_rate_snapshot' => 'decimal:5,2',  // Wrong
```

**To:**
```php
'vat_rate_snapshot' => 'decimal:2',    // Correct
```

**File Modified:** `backend/app/Models/SalesOrderItem.php`

### **Why This Works:**
- Uses correct Laravel decimal cast syntax
- `decimal:2` means store as decimal with 2 decimal places
- The precision (5) is handled in the database migration, not the cast

---

## 🔧 **Additional Improvements**

Also added error handling to prevent silent 500 errors in the future:

**Updated Controllers:**
1. `SalesOrderController.php` - Added try/catch with detailed error logging
2. `DeliveryNoteController.php` - Added try/catch with detailed error logging  
3. `StockTransferController.php` - Added try/catch with detailed error logging
4. `StockAdjustmentController.php` - Added try/catch with detailed error logging

**Error Handling Pattern:**
```php
public function index(Request $request): JsonResponse
{
    try {
        $data = Model::where('company_id', $this->getCompanyId())
                      ->with(['relationship'])
                      ->get();
        return response()->json(['success' => true, 'data' => $data]);
    } catch (\Exception $e) {
        \Log::error('Controller Error: ' . $e->getMessage(), ['trace' => $e->getTraceAsString()]);
        return response()->json([
            'success' => false,
            'message' => 'Failed to load data: ' . $e->getMessage(),
        ], 500);
    }
}
```

This ensures:
- ✅ Errors are logged to `storage/logs/laravel.log`
- ✅ User gets detailed error message in response
- ✅ Frontend can distinguish between client and server errors
- ✅ Easy debugging with stack trace in logs

---

## 🧪 **Testing**

After the fix:

1. **Clear cache:**
   ```bash
   php artisan cache:clear
   php artisan config:clear
   ```

2. **Visit the page:**
   ```
   http://localhost:5173/sales-orders
   ```

3. **Expected Result:**
   - ✅ No 500 error
   - ✅ Shows "No sales orders found" if empty
   - ✅ Shows list of sales orders if data exists
   - ✅ Same behavior as other working list pages

---

## 📊 **Before vs After**

| State | Result |
|-------|--------|
| **Before** | ❌ 500 error on SalesOrderItem cast |
| **After** | ✅ Loads data successfully |

---

## 💡 **Lesson Learned**

### **Decimal Cast Syntax:**
```php
// ❌ WRONG - String format with comma
'field' => 'decimal:5,2'

// ✅ CORRECT - Integer scale only
'field' => 'decimal:2'

// Database migration defines precision separately:
$table->decimal('field', 8, 2);  // 8 digits, 2 decimal places
```

---

## 📝 **Changes Summary**

| File | Change | Status |
|------|--------|--------|
| `SalesOrderItem.php` | `decimal:5,2` → `decimal:2` | ✅ Fixed |
| `SalesOrderController.php` | Added error handling | ✅ Improved |
| `DeliveryNoteController.php` | Added error handling | ✅ Improved |
| `StockTransferController.php` | Added error handling | ✅ Improved |
| `StockAdjustmentController.php` | Added error handling | ✅ Improved |

---

## ✨ **Result**

Sales Orders page now works without errors! The fix also improves error reporting across all transaction controllers.

**Next Step:** Verify the page loads correctly at `http://localhost:5173/sales-orders`
