# Mobile App API Documentation

**Version:** 1.0  
**Base URL:** `http://localhost:8000/api/v1`  
**Production URL:** `https://your-domain.com/api/v1`  
**Last Updated:** February 3, 2026

---

## 📱 Mobile App Integration Guide

This API is designed to work seamlessly with iOS, Android, React Native, Flutter, and other mobile platforms.

### Authentication
Currently, dashboard endpoints are **open for testing** (no authentication required).  
Other endpoints will require **Bearer Token** authentication:

```http
Authorization: Bearer {your_access_token}
```

### Content Type
All requests must include:
```http
Content-Type: application/json
Accept: application/json
```

---

## 🎯 Dashboard APIs

### 1. Get Dashboard Statistics

Get overview statistics for the dashboard.

**Endpoint:** `GET /dashboard/stats`

**Request:**
```http
GET /api/v1/dashboard/stats
Accept: application/json
```

**Response:** `200 OK`
```json
{
  "total_items": 25,
  "pending_orders": 3,
  "low_stock_count": 0,
  "stock_value": 0
}
```

**Response Fields:**
| Field | Type | Description |
|-------|------|-------------|
| `total_items` | integer | Total number of items in inventory |
| `pending_orders` | integer | Number of pending purchase orders |
| `low_stock_count` | integer | Number of items below reorder level |
| `stock_value` | number | Total value of stock on hand |

**Example (JavaScript/React Native):**
```javascript
fetch('http://localhost:8000/api/v1/dashboard/stats', {
  method: 'GET',
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
})
.then(response => response.json())
.then(data => console.log(data));
```

**Example (Flutter/Dart):**
```dart
final response = await http.get(
  Uri.parse('http://localhost:8000/api/v1/dashboard/stats'),
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
);
final data = jsonDecode(response.body);
```

**Example (Swift/iOS):**
```swift
let url = URL(string: "http://localhost:8000/api/v1/dashboard/stats")!
var request = URLRequest(url: url)
request.setValue("application/json", forHTTPHeaderField: "Accept")

URLSession.shared.dataTask(with: request) { data, response, error in
    if let data = data {
        let json = try? JSONDecoder().decode(DashboardStats.self, from: data)
    }
}.resume()
```

**Example (Kotlin/Android):**
```kotlin
val client = OkHttpClient()
val request = Request.Builder()
    .url("http://localhost:8000/api/v1/dashboard/stats")
    .addHeader("Accept", "application/json")
    .build()

client.newCall(request).execute().use { response ->
    val json = response.body?.string()
}
```

---

### 2. Get Recent Transactions

Get list of recent purchase and sales orders.

**Endpoint:** `GET /dashboard/recent-transactions`

**Query Parameters:**
| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `limit` | integer | No | 10 | Maximum number of transactions to return |

**Request:**
```http
GET /api/v1/dashboard/recent-transactions?limit=5
Accept: application/json
```

**Response:** `200 OK`
```json
[
  {
    "id": "PO-2026-002",
    "type": "Purchase Order",
    "party": "Office Solutions",
    "date": "2026-02-02",
    "amount": 15000.00,
    "status": "Draft"
  },
  {
    "id": "SO-2026-001",
    "type": "Sales Order",
    "party": "ABC Corporation",
    "date": "2026-02-01",
    "amount": 25000.00,
    "status": "Confirmed"
  }
]
```

**Response Fields:**
| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Transaction reference number |
| `type` | string | "Purchase Order" or "Sales Order" |
| `party` | string | Supplier or Customer name |
| `date` | string | Transaction date (YYYY-MM-DD) |
| `amount` | number | Total transaction amount |
| `status` | string | Transaction status |

**Status Values:**
- `Draft` - Order created but not finalized
- `Confirmed` - Order confirmed
- `Approved` - Order approved
- `Received` - Goods received
- `Packed` - Items packed for delivery
- `Delivered` - Goods delivered

---

### 3. Get Warehouse Stock Distribution

Get stock quantity distribution across warehouses.

**Endpoint:** `GET /dashboard/warehouse-stock`

**Request:**
```http
GET /api/v1/dashboard/warehouse-stock
Accept: application/json
```

**Response:** `200 OK`
```json
[
  {
    "warehouse": "Main Warehouse",
    "stock": 15000
  },
  {
    "warehouse": "Secondary Storage",
    "stock": 8500
  },
  {
    "warehouse": "Retail Outlet",
    "stock": 3200
  }
]
```

**Response Fields:**
| Field | Type | Description |
|-------|------|-------------|
| `warehouse` | string | Warehouse name |
| `stock` | number | Total quantity in warehouse |

**Use Case:** Perfect for creating bar charts or pie charts in mobile apps.

---

### 4. Get Low Stock Items

Get items that are below reorder level.

**Endpoint:** `GET /dashboard/low-stock-items`

**Query Parameters:**
| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `limit` | integer | No | 10 | Maximum number of items to return |

**Request:**
```http
GET /api/v1/dashboard/low-stock-items?limit=5
Accept: application/json
```

**Response:** `200 OK`
```json
[
  {
    "item": "ITEM-001 - Notebook A4",
    "current": 25,
    "min": 50,
    "unit": "PCS"
  },
  {
    "item": "ITEM-045 - Pencil HB",
    "current": 12,
    "min": 50,
    "unit": "PCS"
  }
]
```

**Response Fields:**
| Field | Type | Description |
|-------|------|-------------|
| `item` | string | Item code and name |
| `current` | number | Current stock quantity |
| `min` | number | Minimum threshold level |
| `unit` | string | Unit of measure |

---

## 🔐 Authentication (Coming Soon)

When authentication is enabled, you'll need to:

### 1. Login
```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "token_type": "Bearer",
  "expires_in": 3600
}
```

### 2. Use Token in Requests
```http
GET /api/v1/dashboard/stats
Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGc...
Accept: application/json
```

---

## 🌐 CORS Configuration

The API is configured to accept requests from:
- **All origins** (`*`) - Suitable for mobile app development
- **All methods** (GET, POST, PUT, DELETE, etc.)
- **All headers**

This means your mobile app can make direct API calls without CORS issues.

---

## 📊 Response Formats

### Success Response
```json
{
  "success": true,
  "data": { /* your data */ }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": {
    "field_name": ["Error message"]
  }
}
```

### HTTP Status Codes
| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Authentication required |
| 403 | Forbidden - Access denied |
| 404 | Not Found - Resource not found |
| 422 | Unprocessable Entity - Validation failed |
| 500 | Internal Server Error - Server error |

---

## 🧪 Testing the API

### Using cURL (Command Line)
```bash
curl -X GET "http://localhost:8000/api/v1/dashboard/stats" \
  -H "Accept: application/json"
```

### Using Postman
1. Import the collection: `Postman_Collection.json`
2. Set base URL variable: `http://localhost:8000/api/v1`
3. Test all endpoints

### Using Thunder Client (VS Code)
1. Import: `thunder-tests/thunderCollection.json`
2. Test endpoints directly in VS Code

---

## 📱 Platform-Specific Tips

### React Native
```javascript
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api/v1';

export const dashboardAPI = {
  getStats: async () => {
    const response = await axios.get(`${API_BASE_URL}/dashboard/stats`);
    return response.data;
  },
  
  getRecentTransactions: async (limit = 10) => {
    const response = await axios.get(
      `${API_BASE_URL}/dashboard/recent-transactions`,
      { params: { limit } }
    );
    return response.data;
  }
};
```

### Flutter
```dart
import 'package:http/http.dart' as http;
import 'dart:convert';

class DashboardAPI {
  static const String baseURL = 'http://localhost:8000/api/v1';
  
  Future<Map<String, dynamic>> getStats() async {
    final response = await http.get(
      Uri.parse('$baseURL/dashboard/stats'),
      headers: {'Accept': 'application/json'},
    );
    return jsonDecode(response.body);
  }
}
```

### Swift (iOS)
```swift
class DashboardAPI {
    static let baseURL = "http://localhost:8000/api/v1"
    
    func getStats(completion: @escaping (Result<DashboardStats, Error>) -> Void) {
        guard let url = URL(string: "\(Self.baseURL)/dashboard/stats") else { return }
        
        URLSession.shared.dataTask(with: url) { data, response, error in
            if let data = data {
                let decoder = JSONDecoder()
                decoder.keyDecodingStrategy = .convertFromSnakeCase
                do {
                    let stats = try decoder.decode(DashboardStats.self, from: data)
                    completion(.success(stats))
                } catch {
                    completion(.failure(error))
                }
            }
        }.resume()
    }
}
```

### Kotlin (Android)
```kotlin
import retrofit2.http.GET
import retrofit2.http.Query

interface DashboardAPI {
    @GET("dashboard/stats")
    suspend fun getStats(): DashboardStats
    
    @GET("dashboard/recent-transactions")
    suspend fun getRecentTransactions(
        @Query("limit") limit: Int = 10
    ): List<Transaction>
}
```

---

## 🔄 Data Sync & Caching

### Recommended Practices:

1. **Cache Dashboard Data** - Cache for 5-10 minutes
2. **Pull to Refresh** - Allow users to manually refresh
3. **Background Sync** - Sync when app returns to foreground
4. **Offline Support** - Store last fetched data locally
5. **Loading States** - Show loading indicators during API calls

---

## 🚀 Performance Optimization

### Best Practices:

1. **Pagination** - Use `limit` parameter for large datasets
2. **Compression** - API supports gzip compression
3. **Conditional Requests** - Use ETag headers (coming soon)
4. **Batch Requests** - Combine multiple dashboard calls if needed
5. **Minimal Data** - Request only needed fields

---

## 📞 Support & Contact

For API issues or questions:
- **Documentation:** This file
- **API Collection:** `Postman_Collection.json` or `thunder-tests/`
- **Backend Logs:** `backend/storage/logs/laravel.log`

---

## 📝 Changelog

### Version 1.0 (February 3, 2026)
- ✅ Dashboard stats endpoint
- ✅ Recent transactions endpoint
- ✅ Warehouse stock distribution endpoint
- ✅ Low stock items endpoint
- ✅ CORS enabled for all origins
- ✅ JSON response format
- ✅ Mobile-friendly API structure

---

## 🎉 Ready for Mobile Development!

All dashboard APIs are **production-ready** and optimized for mobile app integration. Mobile developers can start implementing these endpoints immediately in their iOS, Android, React Native, or Flutter applications.

**Happy Coding! 📱🚀**
