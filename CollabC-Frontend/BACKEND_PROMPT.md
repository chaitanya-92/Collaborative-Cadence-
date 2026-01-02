# Backend Development Prompt for AI Agent

Use this prompt to create the backend for CollabC:

---

## Task: Create Backend API for CollabC Music Collaboration Platform

Create a complete RESTful backend API for CollabC, a music collaboration platform where artists, producers, and lyricists can connect, share beats and lyrics, and collaborate.

### Requirements:

1. **Technology Stack:**
   - Use Node.js with Express.js
   - Use PostgreSQL or MongoDB for database
   - Implement JWT authentication
   - Use bcrypt for password hashing
   - Add input validation (Joi/Yup)
   - Enable CORS for frontend
   - Add proper error handling

2. **API Endpoints to Implement:**

   **Authentication:**
   - POST `/api/auth/signup` - Register new user
   - POST `/api/auth/login` - Login user
   - GET `/api/auth/me` - Get current user (protected)

   **Artists:**
   - GET `/api/artists/top` - Get top artists
   - GET `/api/artists` - Get all artists (with pagination)
   - GET `/api/artists/search?query=<term>` - Search artists
   - GET `/api/artists/:id` - Get artist by ID

   **Beats:**
   - GET `/api/beats` - Get all beats (with filters: genre, producer, bpm)
   - GET `/api/beats/:id` - Get beat by ID
   - POST `/api/beats` - Create beat (protected - producer only)
   - PUT `/api/beats/:id` - Update beat (protected - owner only)
   - DELETE `/api/beats/:id` - Delete beat (protected - owner only)

   **Lyrics:**
   - GET `/api/lyrics` - Get all lyrics (with filters: genre, artist)
   - GET `/api/lyrics/:id` - Get lyrics by ID
   - POST `/api/lyrics` - Create lyrics (protected - lyricist only)
   - PUT `/api/lyrics/:id` - Update lyrics (protected - owner only)
   - DELETE `/api/lyrics/:id` - Delete lyrics (protected - owner only)

   **Feed:**
   - GET `/api/feed` - Get activity feed (with pagination)

3. **Data Models:**

   **User:**
   - id, name, email, password (hashed), role (user/artist/producer), artistType (lyricist/producer), profilePhoto, bio, followers, following, verified, createdAt, updatedAt

   **Beat:**
   - id, title, bpm, producer, producerId, genre, image, audioUrl, price, duration, tags[], createdAt, updatedAt, plays, likes

   **Lyrics:**
   - id, title, artist, artistId, description, content, genre, mood, language, createdAt, updatedAt, views, likes

   **Feed Post:**
   - id, userId, userName, userAvatar, type (lyrics/beat/collaboration), content, itemId, createdAt, likes, comments

4. **Authentication:**
   - JWT tokens with 7-day expiration
   - Protected routes require `Authorization: Bearer <token>` header
   - Return 401 for invalid/expired tokens

5. **Response Format:**
   - Success: `{ data: {...} }` or `{ data: [...], pagination: {...} }`
   - Error: `{ message: "Error description", errors: [...] }`
   - Use appropriate HTTP status codes (200, 201, 400, 401, 403, 404, 500)

6. **Features to Implement:**
   - Password hashing with bcrypt
   - Input validation on all endpoints
   - Pagination for list endpoints
   - Error handling middleware
   - CORS configuration
   - Environment variables for configuration
   - Database migrations/setup
   - File upload support (for images/audio) - use multer or similar

7. **Environment Variables:**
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

8. **Additional Requirements:**
   - Add proper logging
   - Add rate limiting for production
   - Include database seed data (use the static data from frontend as reference)
   - Create comprehensive README with setup instructions
   - Add API documentation (Swagger/OpenAPI optional but recommended)

9. **Testing:**
   - The frontend is ready and will automatically connect when you set `VITE_API_BASE_URL`
   - Test all endpoints with Postman or similar
   - Ensure CORS is properly configured

10. **Deployment:**
    - Provide deployment instructions (Heroku, Railway, AWS, etc.)
    - Include production environment variable examples
    - Set up file storage (S3, Cloudinary, etc.) for production

### Reference:
- See `BACKEND_SPECIFICATION.md` for detailed API specification
- Frontend expects responses in the format specified
- Frontend uses static data until backend is connected

### Deliverables:
1. Complete backend codebase
2. Database schema/migrations
3. README with setup instructions
4. Environment variable template (.env.example)
5. Seed data script
6. Deployment guide

---

**Start by creating the project structure, then implement authentication, followed by CRUD operations for each resource. Test each endpoint as you build it.**

