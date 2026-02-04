# 📱 Mobile API Quick Reference

**Base URL:** `http://localhost:8000/api/v1`

---

## Dashboard Endpoints

```
GET  /dashboard/stats                    # Statistics overview
GET  /dashboard/recent-transactions      # Recent orders (PO/SO)
GET  /dashboard/warehouse-stock          # Stock by warehouse
GET  /dashboard/low-stock-items          # Items below threshold
```

---

## Request Headers

```http
Accept: application/json
Content-Type: application/json
```

---

## Example Responses

### Stats
```json
{
  "total_items": 25,
  "pending_orders": 3,
  "low_stock_count": 0,
  "stock_value": 0
}
```

### Recent Transactions
```json
[
  {
    "id": "PO-2026-002",
    "type": "Purchase Order",
    "party": "Office Solutions",
    "date": "2026-02-02",
    "amount": 0,
    "status": "Draft"
  }
]
```

### Warehouse Stock
```json
[
  {
    "warehouse": "Main Warehouse",
    "stock": 15000
  }
]
```

### Low Stock Items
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

## Quick Integration

### JavaScript/React Native
```javascript
const response = await fetch('http://localhost:8000/api/v1/dashboard/stats', {
  headers: { 'Accept': 'application/json' }
});
const data = await response.json();
```

### Flutter
```dart
final response = await http.get(
  Uri.parse('http://localhost:8000/api/v1/dashboard/stats'),
  headers: {'Accept': 'application/json'},
);
final data = jsonDecode(response.body);
```

### Swift
```swift
let url = URL(string: "http://localhost:8000/api/v1/dashboard/stats")!
URLSession.shared.dataTask(with: url) { data, _, _ in
  if let data = data {
    let json = try? JSONDecoder().decode(Stats.self, from: data)
  }
}.resume()
```

### Kotlin
```kotlin
val response = client.get("http://localhost:8000/api/v1/dashboard/stats")
val stats = response.body<DashboardStats>()
```

---

## Status Codes

- `200` - Success
- `401` - Unauthorized (auth required)
- `404` - Not Found
- `500` - Server Error

---

## Features

✅ CORS enabled for all origins  
✅ JSON responses  
✅ No authentication required (testing)  
✅ Query parameters supported  
✅ Mobile-optimized  

---

**See full documentation:** `MOBILE_API_DOCUMENTATION.md`
