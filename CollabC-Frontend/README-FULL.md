# CollabC - Music Collaboration Platform

A production-ready full-stack music collaboration web application built with React, Redux, Express.js, and PostgreSQL.

## 🚀 Features

- **User Authentication**: Secure JWT-based login/signup with role-based access control
- **Protected Routes**: Authenticated users only access main content
- **Artist Management**: Browse and discover artists by genre
- **Beat Marketplace**: Upload, sell, and purchase beats
- **Lyrics Management**: Share and collaborate on lyrics
- **User Profiles**: Personalized user profiles with role-specific dashboards
- **Dark/Light Mode**: Theme toggle with persistent storage
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **API Integration**: Full REST API with proper error handling
- **State Management**: Redux with persist for user sessions

## 🛠️ Tech Stack

### Frontend
- React 18+ with Vite
- Redux Toolkit for state management
- Redux Persist for session persistence
- React Router DOM for navigation
- Tailwind CSS for styling
- Axios for HTTP requests
- Express Validator for client-side validation

### Backend
- Node.js with Express
- Prisma ORM with PostgreSQL
- JWT for authentication
- Bcrypt for password hashing
- Pino for logging
- Express Rate Limiting for protection
- Jest + Supertest for testing

## 📋 Prerequisites

- Node.js v18+
- PostgreSQL v12+
- npm or yarn

## 🚀 Getting Started

### 1. Frontend Setup

```bash
cd CollabC-Frontend

# Install dependencies
npm install

# Create .env file from template
cp .env.example .env

# Edit .env to point to your backend
# VITE_API_BASE_URL=http://localhost:5000/api
# VITE_USE_MOCKS=false (to use real backend)

# Run development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

**Demo Credentials**:
- Email: `demo@collabc.com`
- Password: `password123`

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure PostgreSQL connection
# DATABASE_URL="postgresql://user:password@localhost:5432/collabc"
# JWT_SECRET="your-secret-key"

# Run Prisma migrations
npm run prisma:migrate

# Seed the database with demo data
npm run seed

# Start development server
npm run dev
```

The backend will be available at `http://localhost:5000`

## 📖 Project Structure

```
CollabC-Frontend/
├── src/
│   ├── components/           # React components
│   ├── pages/               # Page components
│   ├── Redux/               # Redux store & slices
│   ├── api/                 # API client configuration
│   ├── mocks/               # Mock data for development
│   ├── Atoms/               # Reusable UI atoms
│   ├── Hooks/               # Custom React hooks
│   ├── App.jsx              # Root component
│   └── main.jsx             # Entry point
├── backend/
│   ├── src/
│   │   ├── middleware/      # Auth, logging, error handling
│   │   ├── routes/          # API endpoints
│   │   └── index.js         # Express server
│   ├── prisma/
│   │   ├── schema.prisma    # Database schema
│   │   └── seed.js          # Database seeding
│   └── .env.example         # Environment template
├── vite.config.js
└── README.md
```

## 🔐 API Authentication

All protected endpoints require an Authorization header with a JWT token:

```
Authorization: Bearer <token>
```

The token is automatically included in requests through the API client's interceptor.

## 🔄 API Endpoints

### Auth
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Artists
- `GET /api/artists/top` - Get top artists
- `GET /api/artists/search?query=...` - Search artists
- `GET /api/artists/:id` - Get artist by ID
- `POST /api/artists` - Create artist (protected)

### Beats
- `GET /api/beats` - Get all beats (paginated)
- `GET /api/beats/:id` - Get beat by ID
- `POST /api/beats` - Create beat (protected)
- `DELETE /api/beats/:id` - Delete own beat (protected)

### Lyrics
- `GET /api/lyrics` - Get all lyrics (paginated, searchable)
- `GET /api/lyrics/:id` - Get lyric by ID
- `POST /api/lyrics` - Create lyric (protected)
- `DELETE /api/lyrics/:id` - Delete own lyric (protected)

### Health
- `GET /api/health` - Health check endpoint

## 🗄️ Database Schema

### User
```
- id: String (UUID)
- email: String (unique)
- password: String (hashed)
- name: String
- role: String (user | artist | producer | admin)
- createdAt: DateTime
- updatedAt: DateTime
```

### Artist
```
- id: Int (auto-increment)
- name: String
- genre: String
- bio: String (optional)
- thumbnailUrl: String (optional)
- createdAt: DateTime
- updatedAt: DateTime
```

### Beat
```
- id: Int (auto-increment)
- title: String
- bpm: Int
- producer: String
- fileUrl: String (optional)
- price: Float (optional)
- userId: String (foreign key)
- createdAt: DateTime
- updatedAt: DateTime
```

### Lyric
```
- id: Int (auto-increment)
- title: String
- artist: String
- description: Text
- userId: String (foreign key)
- createdAt: DateTime
- updatedAt: DateTime
```

## 🛡️ Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT-based stateless authentication
- CORS protection with configurable origins
- Rate limiting (100 requests per 15 minutes)
- Input validation with express-validator
- Protected routes with Redux auth checks
- Secure error handling (no sensitive data in responses)

## 🚀 Deployment

### Backend Deployment (Render)

1. Push code to GitHub
2. Create new Web Service on Render
3. Connect GitHub repository
4. Set environment variables:
   - `DATABASE_URL`: PostgreSQL connection string
   - `JWT_SECRET`: Strong random string
   - `ALLOWED_ORIGINS`: Your frontend domain
5. Set build command: `npm install && npm run prisma:deploy && npm run seed`
6. Set start command: `npm start`
7. Deploy!

### Frontend Deployment (Vercel)

1. Push code to GitHub
2. Import project to Vercel
3. Set environment variables:
   - `VITE_API_BASE_URL`: Your backend URL
   - `VITE_USE_MOCKS`: false
4. Deploy!

## 🧪 Testing

### Backend Tests

```bash
cd backend
npm test                    # Run tests once
npm run test:watch        # Watch mode
```

### Frontend Testing (Optional)

```bash
npm run test              # Run tests
npm run test:watch       # Watch mode
```

## 📝 Environment Variables

### Frontend (.env)
```
VITE_USE_MOCKS=false
VITE_API_BASE_URL=http://localhost:5000/api
```

### Backend (.env)
```
DATABASE_URL=postgresql://user:password@localhost:5432/collabc
JWT_SECRET=your-super-secret-key
JWT_EXPIRES_IN=15m
PORT=5000
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:5173
```

## 🔄 Development Workflow

1. **Start Backend**:
   ```bash
   cd backend
   npm run dev
   ```

2. **Start Frontend** (in another terminal):
   ```bash
   npm run dev
   ```

3. **Access Application**:
   - Frontend: http://localhost:5173
   - Backend: http://localhost:5000
   - API Docs: http://localhost:5000/api/health

4. **Test Login**:
   - Email: `demo@collabc.com`
   - Password: `password123`

## 🐛 Troubleshooting

### Database Connection Failed
- Verify PostgreSQL is running: `psql --version`
- Check DATABASE_URL in .env
- Ensure database exists: `createdb collabc`

### Port Already in Use
- Frontend: Change port in vite.config.js
- Backend: Set PORT environment variable

### JWT Token Expired
- Check JWT_EXPIRES_IN setting
- Re-login to get new token

### CORS Errors
- Verify ALLOWED_ORIGINS includes your frontend URL
- Check backend is running

## 📚 Documentation

- [React Documentation](https://react.dev)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Express.js Guide](https://expressjs.com)
- [Tailwind CSS](https://tailwindcss.com)

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/amazing-feature`
2. Commit changes: `git commit -m 'Add amazing feature'`
3. Push to branch: `git push origin feature/amazing-feature`
4. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 🙋 Support

For issues, questions, or suggestions:
1. Check existing GitHub Issues
2. Create new Issue with detailed description
3. Include steps to reproduce for bugs

---

**Built with ❤️ by the CollabC Team**
