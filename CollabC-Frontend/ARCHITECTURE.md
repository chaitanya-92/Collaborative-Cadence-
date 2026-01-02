# 📊 CollabC - Architecture & Flow Diagrams

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     FRONTEND (React + Vite)                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │  Login Page  │  │ Signup Page  │  │ Home/Feed    │           │
│  │ (Protected)  │  │ (Public)     │  │ (Protected)  │           │
│  └────────┬─────┘  └──────┬───────┘  └──────┬───────┘           │
│           │                │                 │                   │
│           └────────────────┼─────────────────┘                   │
│                            │                                      │
│  ┌──────────────────────────▼────────────────────────────┐      │
│  │      Redux Store (authSlice + others)                │      │
│  │  - user, token, isAuthenticated, loading, error      │      │
│  │  - Persisted in localStorage                         │      │
│  └──────────────────────┬───────────────────────────────┘      │
│                         │                                        │
│  ┌──────────────────────▼────────────────────────────┐          │
│  │      ProtectedRoute Wrapper                       │          │
│  │  Checks: isAuthenticated → Redirect to /login     │          │
│  └──────────────────────┬───────────────────────────┘          │
│                         │                                        │
│  ┌──────────────────────▼────────────────────────────┐          │
│  │      Axios API Client (src/api/api.js)           │          │
│  │  - Real Backend (VITE_API_BASE_URL)              │          │
│  │  - OR Mock Data (VITE_USE_MOCKS=true)            │          │
│  │  - Auto-includes JWT token in headers            │          │
│  └──────────────────────┬───────────────────────────┘          │
│                         │                                        │
└─────────────────────────┼────────────────────────────────────────┘
                          │
                  HTTP/REST API Calls
                  (Authorization: Bearer <token>)
                          │
┌─────────────────────────▼────────────────────────────────────────┐
│              BACKEND (Express.js + Node.js)                      │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │ Express Server (src/index.js)                           │    │
│  │ - CORS Protection (ALLOWED_ORIGINS env var)            │    │
│  │ - Rate Limiting (100 req/15 min per IP)                │    │
│  │ - Request Logging (Pino)                               │    │
│  └────────────────────┬────────────────────────────────────┘    │
│                       │                                          │
│  ┌────────────────────▼────────────────────────────────────┐    │
│  │         Routes (src/routes/*.js)                        │    │
│  │                                                         │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌─────────────┐  │    │
│  │  │ /auth        │  │ /artists     │  │ /beats      │  │    │
│  │  │ - signup     │  │ - GET /top   │  │ - GET /     │  │    │
│  │  │ - login      │  │ - GET /search│  │ - POST /    │  │    │
│  │  │ - GET /me    │  │ - POST /     │  │ - DELETE/:id│  │    │
│  │  └──────────────┘  └──────────────┘  └─────────────┘  │    │
│  │                                                         │    │
│  │  ┌──────────────┐                                      │    │
│  │  │ /lyrics      │                                      │    │
│  │  │ - GET /      │                                      │    │
│  │  │ - POST /     │                                      │    │
│  │  │ - DELETE/:id │                                      │    │
│  │  └──────────────┘                                      │    │
│  └────────────────┬─────────────────────────────────────┘     │
│                   │                                             │
│  ┌────────────────▼─────────────────────────────────────┐     │
│  │ Middleware (src/middleware/*.js)                      │     │
│  │                                                       │     │
│  │ ┌──────────────────┐  ┌──────────────────────────┐  │     │
│  │ │ JWT Auth         │  │ Error Handler            │  │     │
│  │ │ - authMiddleware │  │ - Catches exceptions     │  │     │
│  │ │ - Verify token   │  │ - Returns error JSON     │  │     │
│  │ │ - Extract userId │  │ - Logs errors            │  │     │
│  │ └──────────────────┘  └──────────────────────────┘  │     │
│  └────────────────┬─────────────────────────────────────┘     │
│                   │                                             │
│  ┌────────────────▼──────────────────────────────────────┐    │
│  │      Prisma ORM (Database Layer)                      │    │
│  │  - Query builder with type safety                     │    │
│  │  - Connection pooling                                 │    │
│  │  - Prepared statements (prevents SQL injection)       │    │
│  └────────────────┬──────────────────────────────────────┘    │
│                   │                                             │
└───────────────────┼──────────────────────────────────────────────┘
                    │
                    │ SQL Queries
                    │
┌───────────────────▼──────────────────────────────────────────────┐
│       PostgreSQL Database (docker-compose or local)               │
├────────────────────────────────────────────────────────────────────┤
│                                                                    │
│  ┌────────────────┐  ┌────────────────┐  ┌─────────────┐        │
│  │ users          │  │ artists        │  │ beats       │        │
│  │ - id (uuid)    │  │ - id (int)     │  │ - id (int)  │        │
│  │ - email        │  │ - name         │  │ - title     │        │
│  │ - password     │  │ - genre        │  │ - bpm       │        │
│  │ - name         │  │ - bio          │  │ - producer  │        │
│  │ - role         │  │ - thumbnailUrl │  │ - userId FK │        │
│  └────────────────┘  └────────────────┘  └─────────────┘        │
│                                                                    │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │ lyrics                                                   │    │
│  │ - id (int)                                              │    │
│  │ - title                                                 │    │
│  │ - artist                                                │    │
│  │ - description (text)                                    │    │
│  │ - userId FK                                             │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                    │
└────────────────────────────────────────────────────────────────────┘
```

---

## 🔐 Authentication Flow

```
┌─────────────────────────────────────────────────────────────────┐
│ USER SIGNUP                                                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  1. User fills signup form:                                     │
│     name, email, password, role (artist/producer/user)          │
│                                                                   │
│  2. Frontend validates:                                         │
│     - Email format                                              │
│     - Password >= 6 chars                                       │
│     - Passwords match                                           │
│                                                                   │
│  3. Frontend → Backend:                                         │
│     POST /api/auth/signup                                       │
│     { name, email, password, role }                             │
│                                                                   │
│  4. Backend:                                                    │
│     - Validates input (express-validator)                       │
│     - Checks email not duplicate                                │
│     - Hashes password with bcrypt (10 rounds)                   │
│     - Creates user in database                                  │
│     - Generates JWT token (15m expiry)                          │
│                                                                   │
│  5. Backend → Frontend:                                         │
│     { status: "ok", data: { user, token } }                     │
│                                                                   │
│  6. Frontend:                                                   │
│     - Dispatch loginSuccess(user, token)                        │
│     - Redux saves to state                                      │
│     - localStorage.setItem('token', token)                      │
│     - Redirect to home page ("/")                               │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ USER LOGIN                                                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  1. User submits login form:                                    │
│     email, password                                              │
│                                                                   │
│  2. Frontend validates:                                         │
│     - Email format                                              │
│     - Password present                                          │
│                                                                   │
│  3. Frontend → Backend:                                         │
│     POST /api/auth/login                                        │
│     { email, password }                                          │
│                                                                   │
│  4. Backend:                                                    │
│     - Finds user by email                                       │
│     - Compares password with bcrypt.compare()                   │
│     - If invalid → 401 Unauthorized                             │
│     - If valid → Generates JWT token (15m expiry)               │
│                                                                   │
│  5. Backend → Frontend:                                         │
│     { status: "ok", data: { user, token } }                     │
│                                                                   │
│  6. Frontend:                                                   │
│     - Dispatch loginSuccess(user, token)                        │
│     - Redux saves to state + localStorage                       │
│     - Redirect to home ("/")                                    │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ PROTECTED API REQUEST                                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  1. Frontend tries to create lyrics:                            │
│     POST /api/lyrics                                            │
│     { title, artist, description }                              │
│                                                                   │
│  2. Axios Interceptor (api.js):                                 │
│     - Reads token from localStorage                             │
│     - Adds to headers:                                          │
│       Authorization: Bearer <token>                             │
│                                                                   │
│  3. Backend receives request:                                   │
│     POST /api/lyrics                                            │
│     Headers: { Authorization: "Bearer <token>" }                │
│                                                                   │
│  4. authMiddleware:                                             │
│     - Extracts token from header                                │
│     - Calls jwt.verify(token, JWT_SECRET)                       │
│     - If invalid → 401 Unauthorized                             │
│     - If valid → Sets req.userId                                │
│     - Passes to route handler                                   │
│                                                                   │
│  5. Route handler:                                              │
│     - Creates lyric with userId from token                      │
│     - Saves to database                                         │
│     - Returns 201 Created with data                             │
│                                                                   │
│  6. Frontend:                                                   │
│     - Receives response with created lyric                      │
│     - Updates Redux state                                       │
│     - Refreshes UI                                              │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ ROUTE PROTECTION                                                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  1. User tries to access /beats:                                │
│     ↓                                                             │
│  2. Routes.jsx renders <ProtectedRoute><Beats/></ProtectedRoute> │
│     ↓                                                             │
│  3. ProtectedRoute checks Redux:                                │
│     const { isAuthenticated } = useSelector(state => state.auth) │
│     ↓                                                             │
│  4. If isAuthenticated === false:                               │
│     → return <Navigate to="/login" replace />                   │
│     → User redirected to login page                             │
│     ↓                                                             │
│  5. If isAuthenticated === true:                                │
│     → return <Beats />                                          │
│     → Component renders normally                                │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📊 Redux State Management

```
Redux Store Structure:
{
  auth: {
    user: {
      id: "uuid",
      email: "user@example.com",
      name: "John Doe",
      role: "artist"
    },
    token: "eyJhbGciOiJIUzI1NiIs...",
    isAuthenticated: true,
    loading: false,
    error: null
  },
  theme: {
    mode: "dark"  // or "light"
  },
  lyrics: {
    list: [...]
  },
  beats: {
    list: [...]
  },
  // ... other slices
}

localStorage:
{
  "root": {
    "auth": {...},
    "theme": {...},
    // persisted slices
  }
}
```

---

## 🔄 Data Flow

```
Signup/Login:
User Input
  ↓
Redux Dispatch (signupRequest/loginRequest)
  ↓
API Call (axios.post("/auth/signup"))
  ↓
Backend validates & creates user
  ↓
Returns { user, token }
  ↓
Redux Dispatch (loginSuccess)
  ↓
State updated: { user, token, isAuthenticated: true }
  ↓
localStorage saves token
  ↓
Redirect to "/"
  ↓
<ProtectedRoute> sees isAuthenticated=true
  ↓
Home page renders

---

API Request:
React Component
  ↓
useEffect calls api.get("/beats")
  ↓
Axios Interceptor adds token header
  ↓
Backend receives with Authorization header
  ↓
authMiddleware verifies JWT
  ↓
req.userId extracted from token
  ↓
Route handler executes (private data access)
  ↓
Database query returns data
  ↓
Response sent to frontend
  ↓
Component receives data
  ↓
Dispatch to Redux (optional)
  ↓
Component state updated
  ↓
UI re-renders
```

---

## 🗂️ Component Hierarchy

```
<App>
  └─ <Provider> (Redux)
      └─ <PersistGate> (Redux Persist)
          └─ <BrowserRouter> (React Router)
              └─ <Main App Layout>
                  ├─ <Navbar>
                  │   ├─ Profile Dropdown (if authenticated)
                  │   ├─ Login/Signup Links (if not authenticated)
                  │   └─ Theme Toggle
                  ├─ <Sidebar>
                  └─ <Routes>
                      ├─ <Route path="/login" element={<Login />} />
                      ├─ <Route path="/signup" element={<Signup />} />
                      ├─ <Route path="/" element={
                      │   <ProtectedRoute>
                      │     <Home />
                      │   </ProtectedRoute>
                      │ } />
                      ├─ <Route path="/beats" element={
                      │   <ProtectedRoute>
                      │     <Beats />
                      │   </ProtectedRoute>
                      │ } />
                      └─ ... more protected routes
```

---

## 📈 API Request/Response Pattern

```
All responses follow this pattern:

Success Response (200, 201):
{
  "status": "ok",
  "data": {
    // actual response data
  },
  "meta": {  // optional, for paginated endpoints
    "page": 1,
    "perPage": 20,
    "total": 100,
    "totalPages": 5
  }
}

Error Response (400, 401, 403, 404, 500):
{
  "status": "error",
  "message": "Human-readable error message",
  "code": "ERROR_CODE",
  "details": {
    // optional validation details
  }
}

Authenticated Request:
{
  method: "GET|POST|DELETE",
  url: "/api/beats",
  headers: {
    "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "Content-Type": "application/json"
  },
  body: { ... }
}
```

---

## 🔒 Security Layers

```
1. Network Level:
   - HTTPS (in production)
   - CORS validation
   - Rate limiting

2. Authentication Level:
   - Password hashing (bcrypt)
   - JWT tokens (15m expiry)
   - Token verification on each request

3. Authorization Level:
   - Role-based access control
   - User can only modify own content
   - Admin-only endpoints

4. Input Level:
   - Express-validator checks
   - Type validation (Prisma)
   - SQL injection prevention (Prepared statements)

5. Data Level:
   - No sensitive data in errors
   - No passwords returned in responses
   - Proper error messages

6. Session Level:
   - localStorage for token
   - Redux in-memory state
   - Auto-logout on token expiry
```

---

## 📱 Responsive Design

```
Mobile (< 640px):
- Hamburger menu
- Single column layout
- Full-width inputs
- Stacked cards

Tablet (640px - 1024px):
- Sidebar visible
- Two column layout
- Optimized spacing

Desktop (> 1024px):
- Full sidebar
- Three column layout
- Hover effects
- Optimized typography
```

---

**This architecture is production-ready and scalable! 🚀**
