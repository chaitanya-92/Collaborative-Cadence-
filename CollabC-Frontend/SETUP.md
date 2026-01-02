# 🚀 Complete Setup Guide - CollabC Production App

## Overview

This guide walks through setting up both frontend and backend for a production-ready music collaboration platform.

**What's Included:**
- ✅ JWT-based user authentication
- ✅ Protected routes
- ✅ Responsive UI with dark/light mode
- ✅ Redux state management with persistence
- ✅ PostgreSQL database with Prisma ORM
- ✅ REST API with validation & error handling
- ✅ Docker containerization
- ✅ Production-ready code

---

## Part 1: Backend Setup

### Step 1: Install Dependencies

```bash
cd backend
npm install
```

### Step 2: Configure Database

Create `.env` file:

```bash
cp .env.example .env
```

Edit `.env`:

```env
# PostgreSQL - Local development
DATABASE_URL="postgresql://postgres:password@localhost:5432/collabc"

# Or use Docker (easier) - see Step 3

# JWT Configuration
JWT_SECRET="your-super-secret-key-min-32-characters-change-in-production"
JWT_EXPIRES_IN="15m"

# Server
PORT=5000
NODE_ENV=development
ALLOWED_ORIGINS="http://localhost:5173,http://localhost:3000"
```

### Step 3: Choose Your Database Setup

#### Option A: Docker (Recommended for Beginners)

```bash
# Start PostgreSQL + Backend
docker-compose up -d

# Backend runs on http://localhost:5000
```

#### Option B: Local PostgreSQL

```bash
# Install PostgreSQL (macOS with Homebrew)
brew install postgresql@15

# Start PostgreSQL service
brew services start postgresql@15

# Create database
createdb collabc

# Update DATABASE_URL in .env
DATABASE_URL="postgresql://postgres:@localhost:5432/collabc"
```

### Step 4: Setup Database Schema

```bash
# Run Prisma migrations
npm run prisma:migrate

# When prompted, enter migration name (e.g., "init")
```

### Step 5: Seed Demo Data

```bash
npm run seed
```

This creates:
- **Demo User**: `demo@collabc.com` / `password123`
- **4 Artists**: Ava Rivers, Noah Hale, Luna Sky, Milo Reed
- **3 Beats**: Midnight Groove, Sunrise Bounce, Neon Dreams
- **3 Lyrics**: Lost in Sound, City Lights, Echoes of Tomorrow

### Step 6: Start Backend Server

```bash
npm run dev
```

**Output:**
```
🚀 Backend running on http://localhost:5000
```

### Step 7: Test Backend (Optional)

```bash
# In another terminal:

# Health check
curl http://localhost:5000/api/health

# Search artists
curl http://localhost:5000/api/artists/search?query=ava

# Login to get token
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "demo@collabc.com",
    "password": "password123"
  }'
```

---

## Part 2: Frontend Setup

### Step 1: Install Dependencies

```bash
# Go back to frontend directory
cd ../

npm install
```

### Step 2: Configure Environment

Create `.env`:

```bash
cp .env.example .env
```

Edit `.env`:

```env
# API Configuration
VITE_USE_MOCKS=false          # Use real backend
VITE_API_BASE_URL=http://localhost:5000/api

# App Config (optional)
VITE_APP_NAME=CollabC
VITE_APP_VERSION=1.0.0
```

### Step 3: Start Frontend Server

```bash
npm run dev
```

**Output:**
```
  ➜  Local:   http://localhost:5173/
```

### Step 4: Build for Production (Optional)

```bash
npm run build
npm run preview
```

---

## Part 3: Using the Application

### Accessing the App

1. Open browser: http://localhost:5173
2. **You'll be redirected to login** (authentication required)

### Demo Credentials

```
Email: demo@collabc.com
Password: password123
```

### User Roles

- **Listener** (user): Browse beats and lyrics
- **Artist**: Upload and manage lyrics
- **Producer**: Upload and manage beats

### Features to Try

1. **Login/Signup**
   - Click "Sign In" button
   - Use demo credentials or create new account
   - Note: Passwords must be 6+ characters

2. **Browse Content**
   - Visit `/artists` - browse all artists
   - Visit `/beats` - view all beats (paginated)
   - Visit `/lyrics` - search and view lyrics

3. **Create Content** (after login)
   - Click "Create Content" in navbar
   - Add new lyrics as an artist
   - Add new beats as a producer

4. **User Profile**
   - Click avatar in navbar (top right)
   - View profile, role, and logout option

5. **Dark/Light Mode**
   - Click sun/moon icon in navbar
   - Preference persists across sessions

---

## Part 4: Project Structure

```
CollabC-Frontend/
├── src/
│   ├── components/           # React components
│   │   ├── Login.jsx         # Professional login form
│   │   ├── SignupNew.jsx     # Modern signup form
│   │   ├── ProtectedRoute.jsx # Auth guard
│   │   ├── Navbar.jsx        # Top navigation with user menu
│   │   ├── Routes.jsx        # Protected routes setup
│   │   ├── Beats.jsx
│   │   ├── Lyrics.jsx
│   │   └── ...
│   ├── Redux/
│   │   ├── Features/
│   │   │   ├── authSlice.js  # User auth state
│   │   │   ├── themeSlice.js
│   │   │   └── ...
│   │   └── app/
│   │       └── store.js      # Redux store config
│   ├── api/
│   │   └── api.js            # Axios client with mock support
│   ├── mocks/
│   │   └── data.js           # Static fallback data
│   ├── App.jsx
│   └── main.jsx
├── backend/
│   ├── src/
│   │   ├── middleware/
│   │   │   ├── auth.js       # JWT verification
│   │   │   └── errorHandler.js
│   │   ├── routes/
│   │   │   ├── auth.js       # Signup/Login endpoints
│   │   │   ├── artists.js
│   │   │   ├── beats.js
│   │   │   └── lyrics.js
│   │   └── index.js          # Express server entry
│   ├── prisma/
│   │   ├── schema.prisma     # Database schema
│   │   └── seed.js           # Demo data seeding
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── package.json
│   └── .env.example
├── .env.example              # Frontend env template
├── README-FULL.md            # Complete documentation
└── SETUP.md                  # This file
```

---

## Part 5: Common Issues & Solutions

### Issue: Port 5000 Already in Use

```bash
# Backend: Change port
PORT=5001 npm run dev

# Or kill existing process (macOS/Linux)
lsof -i :5000
kill -9 <PID>
```

### Issue: "Cannot connect to database"

**Check:**
1. PostgreSQL is running: `pg_isready`
2. DATABASE_URL is correct in `.env`
3. Database exists: `psql -l`

**Create database manually:**
```bash
psql -U postgres
CREATE DATABASE collabc;
\q
```

### Issue: Frontend shows "Unauthorized" 

**Check:**
1. Backend is running on port 5000
2. `VITE_API_BASE_URL=http://localhost:5000/api` in frontend `.env`
3. Login works (try demo credentials)
4. Token is stored in localStorage

### Issue: "CORS Error"

**Backend Fix:**
```env
ALLOWED_ORIGINS="http://localhost:5173"
```

**Frontend Fix:**
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### Issue: Prisma Client Not Generated

```bash
# Regenerate Prisma client
npx prisma generate

# Or reinstall dependencies
npm install
npm run prisma:generate
```

---

## Part 6: Development Workflow

### Daily Development

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
npm run dev
# Runs on http://localhost:5173
```

**Terminal 3 - (Optional) Database:**
```bash
cd backend
npx prisma studio
# Opens UI at http://localhost:5555
```

### Making Changes

1. **Backend Route Changes**:
   - Edit `backend/src/routes/*.js`
   - Server auto-reloads (nodemon)

2. **Frontend Component Changes**:
   - Edit `src/components/*.jsx`
   - Browser auto-refreshes (Vite)

3. **Database Schema Changes**:
   ```bash
   # Modify backend/prisma/schema.prisma
   npm run prisma:migrate -- --name <change_description>
   ```

---

## Part 7: Authentication Flow

### 1. User Signup/Login

```
Frontend (UI)
    ↓
Redux authSlice (store user, token)
    ↓
API Client (axios)
    ↓
Backend (jwt.sign())
    ↓
Response with token
    ↓
localStorage.setItem('token')
    ↓
Redirect to home page
```

### 2. Protected Request

```
API Client checks localStorage for token
    ↓
Includes in Authorization header
    ↓
Backend middleware (authMiddleware) verifies JWT
    ↓
Extracts userId from token
    ↓
Processes request
    ↓
Returns data or 401 Unauthorized
```

### 3. Route Protection

```
User tries to access /beats
    ↓
<ProtectedRoute> checks Redux isAuthenticated
    ↓
If false → Redirect to /login
    ↓
If true → Render component
```

---

## Part 8: Deployment

### Frontend (Vercel)

1. Push to GitHub
2. Import repo in Vercel
3. Set environment variable:
   ```
   VITE_API_BASE_URL=https://your-backend.com/api
   ```
4. Deploy!

### Backend (Render or Railway)

1. Push to GitHub
2. Create new Web Service
3. Set environment variables:
   ```
   DATABASE_URL=<from postgres service>
   JWT_SECRET=<generate strong string>
   ALLOWED_ORIGINS=https://your-frontend.vercel.app
   ```
4. Set build command: `npm install && npm run prisma:deploy && npm run seed`
5. Deploy!

---

## Part 9: Next Steps

### Immediate:
- [ ] Run both frontend and backend locally
- [ ] Test login/signup with demo credentials
- [ ] Create new user account
- [ ] Browse beats and lyrics

### Soon:
- [ ] Customize branding (logo, colors)
- [ ] Add more user roles (moderator, admin)
- [ ] Implement file uploads (beats, artwork)
- [ ] Add payment integration (Stripe)

### Production:
- [ ] Set strong JWT_SECRET (32+ characters)
- [ ] Configure production DATABASE_URL
- [ ] Setup CI/CD pipeline (GitHub Actions)
- [ ] Setup monitoring (Sentry, DataDog)
- [ ] Configure custom domain
- [ ] Setup SSL certificates

---

## Part 10: Need Help?

### Documentation:
- Frontend: `README-FULL.md`
- Backend: `backend/README.md`

### Commands Reference:

**Backend:**
```bash
npm run dev                  # Development mode
npm run build              # Production build
npm run test               # Run tests
npm run prisma:migrate     # Create migration
npm run prisma:deploy      # Deploy migration
npm run seed               # Seed database
npm run prisma:studio      # Open Prisma UI
```

**Frontend:**
```bash
npm run dev                # Development server
npm run build             # Production build
npm run preview           # Preview production build
npm run lint              # Run linter
```

### Useful Resources:
- [React Documentation](https://react.dev)
- [Redux Toolkit Guide](https://redux-toolkit.js.org)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Express.js Guide](https://expressjs.com)
- [Tailwind CSS](https://tailwindcss.com)

---

**🎉 You're now running a production-ready music collaboration platform!**

Start building amazing features! 🚀
