# CollabC Backend API Specification

This document provides a complete specification for the CollabC backend API. The frontend is ready and uses static data until the backend is connected.

## Base URL
```
http://localhost:5000/api
```
Or your production URL: `https://your-domain.com/api`

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## API Endpoints

### Authentication

#### POST `/auth/signup`
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user" | "artist" | "producer"
}
```

**Response (201):**
```json
{
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "artistType": null,
      "createdAt": "2024-02-15T10:00:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### POST `/auth/login`
Login user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "role": "artist",
      "artistType": "lyricist",
      "profilePhoto": "https://...",
      "bio": "Award-winning artist..."
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error (401):**
```json
{
  "message": "Invalid credentials"
}
```

#### GET `/auth/me`
Get current authenticated user.

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "artist",
    "artistType": "lyricist"
  }
}
```

---

### Artists

#### GET `/artists/top`
Get top/popular artists.

**Response (200):**
```json
[
  {
    "id": 1,
    "name": "Ava Rivers",
    "email": "ava.rivers@collabc.com",
    "genre": "Pop",
    "type": "Singer & Songwriter",
    "profilePhoto": "https://images.unsplash.com/...",
    "bio": "Award-winning pop artist...",
    "followers": 12500,
    "following": 320,
    "verified": true
  },
  ...
]
```

#### GET `/artists`
Get all artists (with optional pagination).

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20)
- `genre` (optional): Filter by genre

**Response (200):**
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

#### GET `/artists/search?query=<search_term>`
Search artists by name or genre.

**Response (200):**
```json
[
  {
    "id": 1,
    "name": "Ava Rivers",
    "genre": "Pop",
    ...
  }
]
```

#### GET `/artists/:id`
Get artist by ID.

**Response (200):**
```json
{
  "id": 1,
  "name": "Ava Rivers",
  "email": "ava.rivers@collabc.com",
  "genre": "Pop",
  "type": "Singer & Songwriter",
  "profilePhoto": "https://...",
  "bio": "Award-winning pop artist...",
  "followers": 12500,
  "following": 320,
  "verified": true,
  "beats": [...],
  "lyrics": [...]
}
```

---

### Beats

#### GET `/beats`
Get all beats.

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page
- `genre` (optional): Filter by genre
- `producer` (optional): Filter by producer ID
- `bpm` (optional): Filter by BPM range (e.g., `80-100`)

**Response (200):**
```json
[
  {
    "id": 1,
    "title": "Midnight Groove",
    "bpm": 90,
    "producer": "BeatSmith",
    "producerId": 2,
    "genre": "Hip-Hop",
    "image": "https://...",
    "audioUrl": "https://...",
    "price": 29.99,
    "duration": 180,
    "tags": ["chill", "vibe", "night"],
    "createdAt": "2024-01-15T10:00:00Z",
    "plays": 1250,
    "likes": 89
  },
  ...
]
```

#### GET `/beats/:id`
Get beat by ID.

**Response (200):**
```json
{
  "id": 1,
  "title": "Midnight Groove",
  "bpm": 90,
  "producer": "BeatSmith",
  "producerId": 2,
  "genre": "Hip-Hop",
  "image": "https://...",
  "audioUrl": "https://...",
  "price": 29.99,
  "duration": 180,
  "tags": ["chill", "vibe", "night"],
  "createdAt": "2024-01-15T10:00:00Z",
  "plays": 1250,
  "likes": 89
}
```

#### POST `/beats`
Create a new beat (Protected - Producer only).

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "title": "New Beat",
  "bpm": 95,
  "genre": "Hip-Hop",
  "image": "https://...",
  "audioUrl": "https://...",
  "price": 29.99,
  "duration": 180,
  "tags": ["chill", "vibe"]
}
```

**Response (201):**
```json
{
  "data": {
    "id": 5,
    "title": "New Beat",
    "bpm": 95,
    "producer": "Current User",
    "producerId": 2,
    "genre": "Hip-Hop",
    "image": "https://...",
    "audioUrl": "https://...",
    "price": 29.99,
    "duration": 180,
    "tags": ["chill", "vibe"],
    "createdAt": "2024-02-15T10:00:00Z",
    "plays": 0,
    "likes": 0
  }
}
```

#### PUT `/beats/:id`
Update beat (Protected - Owner only).

**Headers:** `Authorization: Bearer <token>`

**Request Body:** (same as POST, all fields optional)

**Response (200):**
```json
{
  "data": {
    "id": 1,
    "title": "Updated Beat",
    ...
    "updatedAt": "2024-02-15T11:00:00Z"
  }
}
```

#### DELETE `/beats/:id`
Delete beat (Protected - Owner only).

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "message": "Beat deleted successfully"
}
```

---

### Lyrics

#### GET `/lyrics`
Get all lyrics.

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page
- `genre` (optional): Filter by genre
- `artist` (optional): Filter by artist ID

**Response (200):**
```json
[
  {
    "id": 1,
    "title": "Lost in Sound",
    "artist": "Ava Rivers",
    "artistId": 1,
    "description": "A dreamy chorus...",
    "content": "Lost in sound, I'm floating free...",
    "genre": "Pop",
    "mood": "Dreamy",
    "language": "English",
    "createdAt": "2024-01-12T08:00:00Z",
    "views": 890,
    "likes": 45
  },
  ...
]
```

#### GET `/lyrics/:id`
Get lyrics by ID.

**Response (200):**
```json
{
  "id": 1,
  "title": "Lost in Sound",
  "artist": "Ava Rivers",
  "artistId": 1,
  "description": "A dreamy chorus...",
  "content": "Lost in sound, I'm floating free...",
  "genre": "Pop",
  "mood": "Dreamy",
  "language": "English",
  "createdAt": "2024-01-12T08:00:00Z",
  "views": 890,
  "likes": 45
}
```

#### POST `/lyrics`
Create new lyrics (Protected - Lyricist only).

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "title": "New Lyrics",
  "description": "Description of the lyrics",
  "content": "Full lyrics content...",
  "genre": "Pop",
  "mood": "Dreamy",
  "language": "English"
}
```

**Response (201):**
```json
{
  "data": {
    "id": 5,
    "title": "New Lyrics",
    "artist": "Current User",
    "artistId": 1,
    "description": "Description of the lyrics",
    "content": "Full lyrics content...",
    "genre": "Pop",
    "mood": "Dreamy",
    "language": "English",
    "createdAt": "2024-02-15T10:00:00Z",
    "views": 0,
    "likes": 0
  }
}
```

#### PUT `/lyrics/:id`
Update lyrics (Protected - Owner only).

**Headers:** `Authorization: Bearer <token>`

**Response (200):** (same format as POST response)

#### DELETE `/lyrics/:id`
Delete lyrics (Protected - Owner only).

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "message": "Lyrics deleted successfully"
}
```

---

### Feed

#### GET `/feed`
Get feed posts (activity feed).

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page

**Response (200):**
```json
[
  {
    "id": 1,
    "userId": 1,
    "userName": "Ava Rivers",
    "userAvatar": "https://...",
    "type": "lyrics" | "beat" | "collaboration",
    "content": "Just uploaded my latest lyrics...",
    "itemId": 1,
    "createdAt": "2024-02-15T10:00:00Z",
    "likes": 45,
    "comments": 12
  },
  ...
]
```

---

## Data Models

### User
```typescript
{
  id: number;
  name: string;
  email: string;
  password: string; // hashed
  role: "user" | "artist" | "producer";
  artistType?: "lyricist" | "producer";
  profilePhoto?: string;
  bio?: string;
  followers?: number;
  following?: number;
  verified?: boolean;
  createdAt: string;
  updatedAt: string;
}
```

### Beat
```typescript
{
  id: number;
  title: string;
  bpm: number;
  producer: string;
  producerId: number;
  genre: string;
  image: string;
  audioUrl: string;
  price: number;
  duration: number; // in seconds
  tags: string[];
  createdAt: string;
  updatedAt?: string;
  plays: number;
  likes: number;
}
```

### Lyrics
```typescript
{
  id: number;
  title: string;
  artist: string;
  artistId: number;
  description: string;
  content: string;
  genre: string;
  mood: string;
  language: string;
  createdAt: string;
  updatedAt?: string;
  views: number;
  likes: number;
}
```

### Feed Post
```typescript
{
  id: number;
  userId: number;
  userName: string;
  userAvatar: string;
  type: "lyrics" | "beat" | "collaboration";
  content: string;
  itemId?: number;
  createdAt: string;
  likes: number;
  comments: number;
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Email is required"
    }
  ]
}
```

**Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

## Environment Variables

Backend should use these environment variables:

```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your-secret-key-here
JWT_EXPIRE=7d
DB_HOST=localhost
DB_PORT=5432
DB_NAME=collabc
DB_USER=postgres
DB_PASSWORD=password
CORS_ORIGIN=http://localhost:5173
```

---

## Implementation Notes

1. **Authentication**: Use JWT tokens with expiration
2. **Password Hashing**: Use bcrypt or similar
3. **File Uploads**: For images/audio, use multer or similar
4. **Database**: Use PostgreSQL, MongoDB, or your preferred database
5. **Validation**: Validate all inputs (use Joi, Yup, or similar)
6. **Error Handling**: Return consistent error format
7. **Pagination**: Implement pagination for list endpoints
8. **CORS**: Enable CORS for frontend origin
9. **Rate Limiting**: Implement rate limiting for production
10. **Logging**: Add proper logging for debugging

---

## Testing

The frontend is currently using static data. To test with the backend:

1. Set `VITE_API_BASE_URL=http://localhost:5000/api` in `.env`
2. Set `VITE_USE_MOCKS=false` or remove it
3. Start the backend server
4. The frontend will automatically switch to using the real API

---

## Deployment

### Backend Deployment Checklist:
- [ ] Set up database (PostgreSQL/MongoDB)
- [ ] Configure environment variables
- [ ] Set up file storage (S3, Cloudinary, etc.)
- [ ] Enable HTTPS
- [ ] Set up CORS for production domain
- [ ] Configure JWT secret
- [ ] Set up logging and monitoring
- [ ] Implement rate limiting
- [ ] Set up backup strategy

### Frontend Environment Variables:
```env
VITE_API_BASE_URL=https://api.yourdomain.com/api
VITE_USE_MOCKS=false
```

---

## Support

For questions or issues, refer to the frontend codebase or contact the development team.

