# CollabC Backend API

Production-ready REST API built with Node.js, Express, Prisma, and PostgreSQL.

## 🚀 Quick Start

### Using Docker (Recommended)

```bash
# Start PostgreSQL + Backend
docker-compose up -d

# Run migrations and seed database
docker-compose exec backend npm run prisma:migrate
docker-compose exec backend npm run seed

# Backend is now running on http://localhost:5000
```

### Manual Setup

1. **Prerequisites**
   - Node.js v18+
   - PostgreSQL v12+

2. **Installation**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   # Edit .env with your database URL and JWT secret
   ```

4. **Database Setup**
   ```bash
   npm run prisma:migrate
   npm run seed
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

## 📝 Environment Variables

```
DATABASE_URL=postgresql://user:password@localhost:5432/collabc
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRES_IN=15m
PORT=5000
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
LOG_LEVEL=info
```

## 🔐 Authentication

All API endpoints use JWT bearer token authentication:

```
Authorization: Bearer <token>
```

### Get Token

1. **Signup**
   ```bash
   curl -X POST http://localhost:5000/api/auth/signup \
     -H "Content-Type: application/json" \
     -d '{
       "name": "John Doe",
       "email": "john@example.com",
       "password": "password123",
       "role": "artist"
     }'
   ```

2. **Login**
   ```bash
   curl -X POST http://localhost:5000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{
       "email": "john@example.com",
       "password": "password123"
     }'
   ```

Response:
```json
{
  "status": "ok",
  "data": {
    "user": {
      "id": "user-uuid",
      "email": "john@example.com",
      "name": "John Doe",
      "role": "artist"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

## 📚 API Endpoints

### Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/signup` | Create new user | ❌ |
| POST | `/api/auth/login` | Login user | ❌ |
| GET | `/api/auth/me` | Get current user | ✅ |

### Artists

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/artists/top` | Get top artists | ❌ |
| GET | `/api/artists/search?query=...` | Search artists | ❌ |
| GET | `/api/artists/:id` | Get artist by ID | ❌ |
| POST | `/api/artists` | Create artist | ✅ |

### Beats

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/beats` | List beats (paginated) | ❌ |
| GET | `/api/beats/:id` | Get beat by ID | ❌ |
| POST | `/api/beats` | Create beat | ✅ |
| DELETE | `/api/beats/:id` | Delete beat | ✅ |

### Lyrics

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/lyrics` | List lyrics (paginated) | ❌ |
| GET | `/api/lyrics/:id` | Get lyric by ID | ❌ |
| POST | `/api/lyrics` | Create lyric | ✅ |
| DELETE | `/api/lyrics/:id` | Delete lyric | ✅ |

### Health

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |

## 📋 Request/Response Examples

### Create Lyric

```bash
curl -X POST http://localhost:5000/api/lyrics \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Amazing Song",
    "artist": "John Doe",
    "description": "This is a great song about life..."
  }'
```

**Response (201)**:
```json
{
  "status": "ok",
  "data": {
    "id": 1,
    "title": "Amazing Song",
    "artist": "John Doe",
    "description": "This is a great song about life...",
    "userId": "user-uuid",
    "createdAt": "2025-12-07T10:00:00Z",
    "updatedAt": "2025-12-07T10:00:00Z",
    "user": {
      "id": "user-uuid",
      "name": "John Doe"
    }
  }
}
```

### Search Artists

```bash
curl -X GET "http://localhost:5000/api/artists/search?query=river"
```

**Response (200)**:
```json
{
  "status": "ok",
  "data": [
    {
      "id": 1,
      "name": "Ava Rivers",
      "genre": "Pop",
      "bio": "Pop sensation",
      "thumbnailUrl": null,
      "createdAt": "2025-12-07T10:00:00Z",
      "updatedAt": "2025-12-07T10:00:00Z"
    }
  ]
}
```

## 🔄 Pagination

Endpoints supporting pagination accept:
- `page` (default: 1)
- `perPage` (default: 20, max: 100)

**Example**:
```bash
curl http://localhost:5000/api/beats?page=2&perPage=10
```

**Response**:
```json
{
  "status": "ok",
  "data": [...],
  "meta": {
    "page": 2,
    "perPage": 10,
    "total": 50,
    "totalPages": 5
  }
}
```

## 🛡️ Error Handling

All errors return consistent format:

```json
{
  "status": "error",
  "message": "User-friendly error message",
  "code": "ERROR_CODE",
  "details": {...}
}
```

**Status Codes**:
- 200: Success
- 201: Created
- 400: Bad Request / Validation Error
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Server Error

## 🗄️ Database

### Schema

```prisma
model User {
  id        String     @id @default(cuid())
  email     String     @unique
  password  String
  name      String
  role      String     @default("user")
  createdAt DateTime   @default(now())
  updatedAt DateTime   @updatedAt
  lyrics    Lyric[]
  beats     Beat[]
}

model Artist {
  id           Int      @id @default(autoincrement())
  name         String
  genre        String
  bio          String?
  thumbnailUrl String?
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
}

model Beat {
  id        Int      @id @default(autoincrement())
  title     String
  bpm       Int
  producer  String
  fileUrl   String?
  price     Float?
  userId    String?
  user      User?    @relation(fields: [userId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Lyric {
  id          Int      @id @default(autoincrement())
  title       String
  artist      String
  description String
  userId      String?
  user        User?    @relation(fields: [userId], references: [id])
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

### Migrations

```bash
# Create migration
npm run prisma:migrate -- --name <migration_name>

# Deploy migrations (production)
npm run prisma:deploy

# Reset database (⚠️ deletes all data)
npx prisma migrate reset
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# Coverage
npm test -- --coverage
```

## 🐛 Debugging

### Prisma Studio

```bash
npx prisma studio
```

Opens browser UI to view/edit database at http://localhost:5555

### Logs

Logs are output to console with pino logger:
```bash
# Change log level in .env
LOG_LEVEL=debug
```

## 📦 Database Seeding

Seed database with demo data:

```bash
npm run seed
```

**Demo User**:
- Email: `demo@collabc.com`
- Password: `password123`
- Role: `artist`

**Demo Data**:
- 4 Artists
- 3 Beats
- 3 Lyrics

## 🚀 Deployment

### Render

1. Create PostgreSQL database on Render
2. Create Web Service, connect GitHub repo
3. Set environment variables:
   ```
   DATABASE_URL=<render-postgres-url>
   JWT_SECRET=<strong-random-string>
   ALLOWED_ORIGINS=https://your-frontend.vercel.app
   NODE_ENV=production
   ```
4. Set build command: `npm install && npm run prisma:deploy && npm run seed`
5. Set start command: `npm start`

### Railway

1. Add PostgreSQL service
2. Create Node.js service from GitHub
3. Set same environment variables
4. Deploy!

### DigitalOcean App Platform

1. Create App via dashboard
2. Connect GitHub repo
3. Configure PostgreSQL service
4. Set environment variables
5. Deploy!

## 📝 API Documentation

Generate OpenAPI spec:

```bash
# Auto-generated with swagger-jsdoc (optional)
npm run docs
```

## 🔗 Frontend Integration

Set frontend environment:

```
VITE_API_BASE_URL=https://api.collabc.com
VITE_USE_MOCKS=false
```

## 📞 Support

For issues or questions:
1. Check logs: `npm run dev`
2. Check Prisma docs: https://www.prisma.io/docs
3. Check Express docs: https://expressjs.com

---

**Built with ❤️ for CollabC**
