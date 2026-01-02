import "dotenv/config";
import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { httpLogger } from "./middleware/logger.js";
import { authMiddleware, optionalAuth } from "./middleware/auth.js";
import { errorHandler } from "./middleware/errorHandler.js";

import authRoutes from "./routes/auth.js";
import artistRoutes from "./routes/artists.js";
import beatRoutes from "./routes/beats.js";
import lyricRoutes from "./routes/lyrics.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: (process.env.ALLOWED_ORIGINS || "http://localhost:5173").split(","),
    credentials: true,
  })
);
app.use(express.json());
app.use(httpLogger);

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests from this IP, please try again later.",
});
app.use("/api/", limiter);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime(), timestamp: new Date() });
});

// Routes
app.post("/api/auth/signup", (req, res, next) => {
  // No auth needed
  next();
});
app.post("/api/auth/login", (req, res, next) => {
  // No auth needed
  next();
});
app.use("/api/auth", authRoutes);

// Protected routes
app.use("/api/auth", authMiddleware, (req, res, next) => {
  if (req.path !== "/me") return next();
  next();
});

app.get("/api/auth/me", authMiddleware, (req, res, next) => {
  authRoutes.stack
    .find((r) => r.route && r.route.path === "/me")
    ?.route.stack[0].handle(req, res, next);
});

app.use("/api/artists", optionalAuth, artistRoutes);
app.post("/api/artists", authMiddleware, (req, res, next) => next());

app.use("/api/beats", optionalAuth, beatRoutes);
app.post("/api/beats", authMiddleware, (req, res, next) => next());
app.delete("/api/beats/:id", authMiddleware, (req, res, next) => next());

app.use("/api/lyrics", optionalAuth, lyricRoutes);
app.post("/api/lyrics", authMiddleware, (req, res, next) => next());
app.delete("/api/lyrics/:id", authMiddleware, (req, res, next) => next());

// Error handling
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});

export default app;
