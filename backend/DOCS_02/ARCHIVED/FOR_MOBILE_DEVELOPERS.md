# 🎯 For Mobile App Developers

## Quick Start Guide

Your API is **READY** for mobile app integration! 🚀

---

## 🔗 API Endpoint

**Base URL:** `http://localhost:8000/api/v1`

Replace with your production URL when deploying:
```
Production: https://your-domain.com/api/v1
```

---

## 📱 Available Dashboard APIs

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/dashboard/stats` | GET | Get total items, pending orders, low stock count, stock value |
| `/dashboard/recent-transactions` | GET | Get recent purchase and sales orders |
| `/dashboard/warehouse-stock` | GET | Get stock distribution by warehouse |
| `/dashboard/low-stock-items` | GET | Get items below reorder level |

---

## ✅ Ready to Use Features

- ✅ **CORS Enabled** - Works from any mobile app
- ✅ **JSON Responses** - Standard JSON format
- ✅ **No Auth Required** (for testing) - Start coding immediately
- ✅ **Query Parameters** - Limit results, filter data
- ✅ **Mobile Optimized** - Fast, lightweight responses

---

## 🚀 Quick Test

Test if API is working from your mobile app:

```bash
curl -X GET "http://localhost:8000/api/v1/dashboard/stats" \
  -H "Accept: application/json"
```

Expected Response:
```json
{
  "total_items": 25,
  "pending_orders": 3,
  "low_stock_count": 0,
  "stock_value": 0
}
```

---

## 📚 Documentation Files

1. **[MOBILE_API_DOCUMENTATION.md](MOBILE_API_DOCUMENTATION.md)** - Complete API documentation with examples for:
   - React Native (JavaScript)
   - Flutter (Dart)
   - iOS (Swift)
   - Android (Kotlin)

2. **[MOBILE_API_QUICK_REFERENCE.md](MOBILE_API_QUICK_REFERENCE.md)** - Quick reference card

3. **[Mobile_API_Collection.json](Mobile_API_Collection.json)** - Import into Postman/Thunder Client

---

## 💻 Platform Examples

### React Native
```javascript
const getStats = async () => {
  const response = await fetch('http://localhost:8000/api/v1/dashboard/stats', {
    headers: { 'Accept': 'application/json' }
  });
  return await response.json();
};
```

### Flutter
```dart
Future<Map<String, dynamic>> getStats() async {
  final response = await http.get(
    Uri.parse('http://localhost:8000/api/v1/dashboard/stats'),
    headers: {'Accept': 'application/json'},
  );
  return jsonDecode(response.body);
}
```

### iOS (Swift)
```swift
func getStats() {
  let url = URL(string: "http://localhost:8000/api/v1/dashboard/stats")!
  URLSession.shared.dataTask(with: url) { data, _, _ in
    if let data = data {
      let stats = try? JSONDecoder().decode(DashboardStats.self, from: data)
    }
  }.resume()
}
```

### Android (Kotlin)
```kotlin
suspend fun getStats(): DashboardStats {
  val response = client.get("http://localhost:8000/api/v1/dashboard/stats")
  return response.body()
}
```

---

## 🔧 Configuration Notes

### CORS Settings
```php
// backend/config/cors.php
'allowed_origins' => ['*']  // Accepts requests from any mobile app
```

### API Routes
```php
// backend/routes/api.php
Route::prefix('v1')->group(function () {
    Route::get('dashboard/stats', ...);
    Route::get('dashboard/recent-transactions', ...);
    Route::get('dashboard/warehouse-stock', ...);
    Route::get('dashboard/low-stock-items', ...);
});
```

---

## 📊 Response Format

All endpoints return clean JSON:

```json
{
  "field_name": "value",
  "numeric_field": 123,
  "array_field": [...]
}
```

Error responses (when errors occur):
```json
{
  "success": false,
  "message": "Error description",
  "errors": {
    "field": ["Error message"]
  }
}
```

---

## 🎨 UI Integration Tips

### Dashboard Screen
Use the 4 endpoints to create:
1. **Stats Cards** - Show total items, pending orders, low stock, stock value
2. **Recent Activity List** - Display recent transactions
3. **Warehouse Chart** - Bar chart of stock distribution
4. **Low Stock Alert** - Warning list of items to reorder

### Refresh Strategy
- Pull-to-refresh on dashboard
- Auto-refresh every 5-10 minutes
- Cache responses for offline mode

### Loading States
- Show skeleton screens while loading
- Handle errors gracefully
- Display "No data" states appropriately

---

## 🔐 Authentication (Future)

Currently, dashboard endpoints are **open for testing**.

When authentication is enabled, add Bearer token:

```javascript
headers: {
  'Authorization': 'Bearer YOUR_TOKEN_HERE',
  'Accept': 'application/json'
}
```

---

## 📞 Need Help?

- **Full Documentation:** `MOBILE_API_DOCUMENTATION.md`
- **Quick Reference:** `MOBILE_API_QUICK_REFERENCE.md`
- **API Collection:** Import `Mobile_API_Collection.json` into Postman
- **Backend Logs:** `backend/storage/logs/laravel.log`

---

## ✨ Start Building!

Your API is ready! Start integrating these endpoints into your mobile app.

**Happy Coding! 📱💻**
