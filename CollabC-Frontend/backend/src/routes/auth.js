import express from "express";
import { body, validationResult } from "express-validator";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import { generateToken } from "../middleware/auth.js";
import { AppError } from "../middleware/errorHandler.js";

const router = express.Router();
const prisma = new PrismaClient();

// Signup
router.post(
  "/signup",
  [
    body("email").isEmail().withMessage("Invalid email"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
    body("name").notEmpty().withMessage("Name is required"),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res
          .status(400)
          .json({ status: "error", code: "VALIDATION_ERROR", details: errors.array() });
      }

      const { email, password, name, role } = req.body;

      const existing = await prisma.user.findUnique({ where: { email } });
      if (existing) {
        return res
          .status(400)
          .json({
            status: "error",
            message: "Email already registered",
            code: "EMAIL_EXISTS",
          });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await prisma.user.create({
        data: {
          email,
          password: hashedPassword,
          name,
          role: role || "user",
        },
      });

      const token = generateToken(user.id);

      res.status(201).json({
        status: "ok",
        data: {
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
          },
          token,
        },
      });
    } catch (error) {
      next(error);
    }
  }
);

// Login
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Invalid email"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res
          .status(400)
          .json({ status: "error", code: "VALIDATION_ERROR", details: errors.array() });
      }

      const { email, password } = req.body;

      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        return res
          .status(401)
          .json({
            status: "error",
            message: "Invalid email or password",
            code: "INVALID_CREDENTIALS",
          });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res
          .status(401)
          .json({
            status: "error",
            message: "Invalid email or password",
            code: "INVALID_CREDENTIALS",
          });
      }

      const token = generateToken(user.id);

      res.json({
        status: "ok",
        data: {
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
          },
          token,
        },
      });
    } catch (error) {
      next(error);
    }
  }
);

// Me endpoint (get current user)
router.get("/me", async (req, res, next) => {
  try {
    if (!req.userId) {
      return res
        .status(401)
        .json({
          status: "error",
          message: "Not authenticated",
          code: "UNAUTHORIZED",
        });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: { id: true, email: true, name: true, role: true },
    });

    if (!user) {
      return res
        .status(404)
        .json({ status: "error", message: "User not found", code: "NOT_FOUND" });
    }

    res.json({ status: "ok", data: { user } });
  } catch (error) {
    next(error);
  }
});

export default router;
