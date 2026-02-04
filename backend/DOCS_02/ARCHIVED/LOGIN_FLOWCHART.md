# Login Flow Chart - Inventory Management System

## Complete Login Process Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│                    USER VISITS LOGIN PAGE                           │
│                     (LoginPage.jsx)                                 │
└─────────────────────────────┬───────────────────────────────────────┘
                              │
                              ▼
                    ┌─────────────────────┐
                    │  Display Login Form  │
                    │ - Email field       │
                    │ - Password field    │
                    │ - Login button      │
                    └─────────────────────┘
                              │
                              ▼
                    ┌─────────────────────┐
                    │   User Enters        │
                    │   Credentials        │
                    └─────────────────────┘
                              │
                              ▼
                    ┌─────────────────────────────────────┐
                    │  User Clicks "Login" Button         │
                    │  handleLogin() triggered            │
                    └─────────────────────┬───────────────┘
                                          │
                                          ▼
                              ┌───────────────────────┐
                              │  Validate Input       │
                              │  - Check email exists?│
                              │  - Check password?    │
                              └───────────┬───────────┘
                                          │
                        ┌─────────────────┴──────────────────┐
                        │                                    │
                   NO   ▼                                    ▼   YES
            ┌──────────────────────┐              ┌──────────────────────┐
            │ Show Error Message   │              │ Validation Passed    │
            │ "Please enter email  │              │ Set Loading=true     │
            │  and password"       │              │ Clear previous errors │
            └──────────────────────┘              └──────────┬───────────┘
                        │                                    │
                        │                                    ▼
                        │                    ┌────────────────────────────┐
                        │                    │ Call authService.login()   │
                        │                    │ POST /api/v1/auth/login    │
                        │                    └────────────┬───────────────┘
                        │                                 │
                        │                                 ▼
                        │                    ┌────────────────────────────┐
                        │                    │  BACKEND: AuthController   │
                        │                    │  login(Request)            │
                        │                    └────────────┬───────────────┘
                        │                                 │
                        │                    ┌────────────▼──────────────┐
                        │                    │ Validate Request:         │
                        │                    │ - email is required       │
                        │                    │ - password is required    │
                        │                    │ - password min:6 chars    │
                        │                    └────────────┬──────────────┘
                        │                                 │
                        │                 ┌───────────────┴───────────────┐
                        │                 │                               │
                        │            VALID▼                          INVALID▼
                        │    ┌──────────────────────┐     ┌─────────────────────┐
                        │    │ Find User in DB      │     │ Return 422 Error    │
                        │    │ WHERE email = input  │     │ Validation failed   │
                        │    └──────────┬───────────┘     └─────────────────────┘
                        │               │                           │
                        │               ▼                           │
                        │    ┌─────────────────────────┐            │
                        │    │ User Found?             │            │
                        │    │ Hash::check(password)   │            │
                        │    │ matches?                │            │
                        │    └──────┬──────────┬──────┘             │
                        │           │          │                    │
                        │      NO   │      YES │                    │
                        │      ┌────▼─┐ ┌─────▼──────┐              │
                        │      │ FAIL │ │  PASSWORD   │              │
                        │      │      │ │  MATCHES   │              │
                        │      └──┬───┘ └──────┬──────┘              │
                        │         │           │                     │
                        └─────────┤           │                     │
                                  │           ▼                     │
                                  │  ┌─────────────────────┐        │
                                  │  │ Create API Token    │        │
                                  │  │ $user->createToken()│        │
                                  │  │ using Sanctum       │        │
                                  │  └──────────┬──────────┘        │
                                  │             │                   │
                                  │             ▼                   │
                                  │  ┌──────────────────────────┐   │
                                  │  │ Load User Relationships  │   │
                                  │  │ - roles.permissions      │   │
                                  │  │ - company                │   │
                                  │  └──────────┬───────────────┘   │
                                  │             │                   │
                                  │             ▼                   │
                                  │  ┌──────────────────────────┐   │
                                  │  │ Return Success Response: │   │
                                  │  │ {                        │   │
                                  │  │   success: true,         │   │
                                  │  │   data: {                │   │
                                  │  │     user: {              │   │
                                  │  │       id, name, email,   │   │
                                  │  │       company_id,        │   │
                                  │  │       roles, permissions │   │
                                  │  │     },                   │   │
                                  │  │     token: "abc123..."   │   │
                                  │  │   }                      │   │
                                  │  │ }                        │   │
                                  │  └──────────┬───────────────┘   │
                                  │             │                   │
                                  │             │                   │
                        ┌─────────────────────┐ │ ┌──────────────┐  │
                        │  Return 401 Error:  │ │ │ Return Error │  │
                        │ {                   │ │ │ {            │  │
                        │   success: false,   │ │ │   success:   │  │
                        │   message: "Invalid │ │ │   false,     │  │
                        │   credentials"      │ │ │   message:   │  │
                        │ }                   │ │ │   error      │  │
                        └──────────┬──────────┘ │ │ }            │  │
                                   │            │ └──────────────┘  │
                                   │            │                   │
                                   └────────┬───┴─────────┬──────────┘
                                            │             │
                              ┌─────────────▼─┐    ┌──────▼───────────┐
                              │   FRONTEND:   │    │ API Response     │
                              │   Receive OK  │    │ handled by       │
                              │   Response    │    │ authAxios        │
                              └────────┬──────┘    │ interceptor      │
                                       │          └──────┬───────────┘
                                       │                 │
                                       ▼                 ▼
                              ┌─────────────────────────────────────┐
                              │ authAxios.interceptors.response      │
                              │ Checks status code                  │
                              └────────────┬────────────────────────┘
                                           │
                        ┌──────────────────┼──────────────────┐
                        │                  │                  │
                      200-299 OK        401 UNAUTHORIZED    OTHER ERROR
                        │                  │                  │
                        ▼                  ▼                  ▼
                    ┌────────┐      ┌──────────────┐    ┌──────────────┐
                    │ SUCCESS│      │Clear auth    │    │ Return Error │
                    │Return  │      │& redirect to │    │ to catch     │
                    │response│      │/login        │    │ block        │
                    └────┬───┘      └──────────────┘    └──────┬───────┘
                         │                                     │
                         ▼                                     ▼
                    ┌──────────────────────────────────────────────────┐
                    │ authService.login() success                      │
                    │ if (response.data.success)                       │
                    └──────┬─────────────────────────────────────────┘
                           │
                    ┌──────▼─────────────────────────────┐
                    │ Extract user and token             │
                    │ from response.data.data            │
                    └──────┬──────────────────────────────┘
                           │
                    ┌──────▼──────────────────────────────────────┐
                    │ useAuthStore.getState().setAuth()          │
                    │ Save to Zustand state:                     │
                    │ - user object                              │
                    │ - token (for future API calls)             │
                    │ - isAuthenticated = true                   │
                    │ - permissions array                        │
                    │ Save token to localStorage                 │
                    └──────┬───────────────────────────────────────┘
                           │
                    ┌──────▼──────────────────────────────┐
                    │ handleLogin() sets:                 │
                    │ - loading = false                   │
                    │ - error = ''                        │
                    │ - result.success = true             │
                    └──────┬───────────────────────────────┘
                           │
                    ┌──────▼──────────────────────────────┐
                    │ Show Success Toast:                 │
                    │ "Login successful!"                 │
                    └──────┬───────────────────────────────┘
                           │
                    ┌──────▼──────────────────────────────────┐
                    │ navigate('/')                          │
                    │ Redirect to Dashboard                  │
                    │ Protected route checks auth token      │
                    └──────┬───────────────────────────────────┘
                           │
                           ▼
                    ┌──────────────────────────────────────────┐
                    │  DASHBOARD LOADED                        │
                    │  User is authenticated & authorized      │
                    │  Future API calls include Authorization  │
                    │  Bearer token in headers                 │
                    └──────────────────────────────────────────┘

```

---

## Error Handling Scenarios

### Scenario 1: Invalid Credentials (Wrong Email/Password)
```
User submits login
    ↓
Backend finds user but password hash doesn't match
    ↓
Returns: { success: false, message: "Invalid credentials" } (401)
    ↓
Frontend catches error in authService.login()
    ↓
result.success = false
    ↓
setError() is called with error message
    ↓
Alert shows: "Invalid credentials"
    ↓
Toast error notification appears
    ↓
User remains on login page
```

### Scenario 2: User Not Found
```
User submits login
    ↓
Backend WHERE email = input → No user found
    ↓
Hash::check() comparison fails (user is null)
    ↓
Returns: { success: false, message: "Invalid credentials" } (401)
    ↓
Same as Scenario 1
```

### Scenario 3: Unauthorized Access (Token Expired)
```
User already logged in, makes API request
    ↓
Server returns 401 (Token invalid/expired)
    ↓
authAxios interceptor catches 401
    ↓
Clear all auth state from Zustand
    ↓
window.location.href = '/login'
    ↓
User redirected to login page
```

### Scenario 4: Network/Server Error
```
User submits login
    ↓
Network error occurs
    ↓
authService.login() catch block triggered
    ↓
Returns: { success: false, message: "Login failed" }
    ↓
setError() called
    ↓
Alert shows: "Login failed"
    ↓
User can retry
```

---

## Technology Stack Used

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **Frontend Framework** | React | UI rendering |
| **Navigation** | React Router | Route handling |
| **State Management** | Zustand | Global auth state |
| **HTTP Client** | Axios | API requests |
| **Validation** | MUI TextField | Form input |
| **UI Library** | Material-UI (MUI) | Components & styling |
| **Notifications** | React Toastify | Toast messages |
| **Backend Framework** | Laravel | API server |
| **Authentication** | Laravel Sanctum | Token-based auth |
| **Token Storage** | localStorage + Zustand | Persist auth session |
| **Password Hashing** | bcrypt (via Hash::check) | Secure password comparison |

---

## Key Endpoints

### Authentication Endpoints
| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| POST | `/api/v1/auth/login` | No | User login, returns token |
| POST | `/api/v1/auth/logout` | Yes | Clear user session |
| GET | `/api/v1/auth/me` | Yes | Get current user info |

---

## Security Features Implemented

✅ **Password Hashing** - Passwords hashed with bcrypt before comparison
✅ **API Tokens** - Laravel Sanctum tokens for stateless auth
✅ **CORS Headers** - Cross-origin requests configured
✅ **Auto Token Injection** - Token automatically added to all requests
✅ **401 Interception** - Auto-logout on token expiration
✅ **localStorage Persistence** - Tokens persisted for session recovery
✅ **Role-based Permissions** - Loaded with login response
✅ **Email Validation** - Server-side validation on login endpoint

---

## Data Flow Summary

```
┌─────────────────────────────────────────────────────────────┐
│                      FRONTEND (React)                       │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ LoginPage.jsx → handleLogin()                         │ │
│  │   ↓                                                   │ │
│  │ authService.login(email, password)                   │ │
│  │   ↓                                                   │ │
│  │ authAxios.post('/auth/login', {email, password})     │ │
│  └───────────────────────┬───────────────────────────────┘ │
└────────────────────────────┼────────────────────────────────┘
                             │ HTTP POST + JSON
┌────────────────────────────┼────────────────────────────────┐
│                      BACKEND (Laravel)                      │
│  ┌───────────────────────┴─────────────────────────────┐  │
│  │ AuthController@login                                │  │
│  │   ├─ Validate input                                 │  │
│  │   ├─ Find user by email                             │  │
│  │   ├─ Hash::check() password                         │  │
│  │   ├─ Create token ($user->createToken())           │  │
│  │   ├─ Load roles & permissions                       │  │
│  │   └─ Return JSON response with token                │  │
│  └───────────────────────┬─────────────────────────────┘  │
└────────────────────────────┼────────────────────────────────┘
                             │ HTTP 200 + JSON token
┌────────────────────────────┼────────────────────────────────┐
│                      FRONTEND (React)                       │
│  ┌───────────────────────┴─────────────────────────────┐  │
│  │ authService.login() success handler                 │  │
│  │   ├─ Extract user & token                           │  │
│  │   ├─ useAuthStore.setAuth(user, token)              │  │
│  │   ├─ Save token to localStorage                     │  │
│  │   ├─ Show success toast                             │  │
│  │   └─ navigate('/') → Dashboard                       │  │
│  │                                                     │  │
│  │ All future requests:                                │  │
│  │ authAxios interceptor adds:                         │  │
│  │ headers.Authorization = 'Bearer ' + token           │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## Session Persistence

**How user stays logged in:**
1. Token saved to browser localStorage
2. On page reload, app checks localStorage for token
3. If token exists, user is restored from Zustand state
4. Token included in all API requests via axios interceptor
5. If token invalid, 401 interceptor clears auth & redirects to login

