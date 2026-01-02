import express from "express";
import { PrismaClient } from "@prisma/client";
import { body, validationResult, query } from "express-validator";

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/beats
router.get(
  "/",
  query("page").optional().isInt({ min: 1 }).toInt(),
  query("perPage").optional().isInt({ min: 1, max: 100 }).toInt(),
  async (req, res, next) => {
    try {
      const page = req.query.page || 1;
      const perPage = req.query.perPage || 20;
      const skip = (page - 1) * perPage;

      const total = await prisma.beat.count();
      const beats = await prisma.beat.findMany({
        skip,
        take: perPage,
        include: { user: { select: { id: true, name: true } } },
        orderBy: { createdAt: "desc" },
      });

      res.json({
        status: "ok",
        data: beats,
        meta: { page, perPage, total, totalPages: Math.ceil(total / perPage) },
      });
    } catch (error) {
      next(error);
    }
  }
);

// GET /api/beats/:id
router.get("/:id", async (req, res, next) => {
  try {
    const beat = await prisma.beat.findUnique({
      where: { id: parseInt(req.params.id) },
      include: { user: { select: { id: true, name: true } } },
    });
    if (!beat)
      return res
        .status(404)
        .json({ status: "error", message: "Beat not found", code: "NOT_FOUND" });
    res.json({ status: "ok", data: beat });
  } catch (error) {
    next(error);
  }
});

// POST /api/beats (protected)
router.post(
  "/",
  [
    body("title").notEmpty().withMessage("Title is required"),
    body("bpm").isInt({ min: 40, max: 300 }).withMessage("BPM must be between 40 and 300"),
    body("producer").notEmpty().withMessage("Producer is required"),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty())
        return res
          .status(400)
          .json({ status: "error", code: "VALIDATION_ERROR", details: errors.array() });

      if (!req.userId)
        return res
          .status(401)
          .json({
            status: "error",
            message: "Not authenticated",
            code: "UNAUTHORIZED",
          });

      const { title, bpm, producer, fileUrl, price } = req.body;
      const beat = await prisma.beat.create({
        data: { title, bpm, producer, fileUrl, price, userId: req.userId },
        include: { user: { select: { id: true, name: true } } },
      });

      res
        .status(201)
        .json({ status: "ok", data: beat });
    } catch (error) {
      next(error);
    }
  }
);

// DELETE /api/beats/:id (protected)
router.delete("/:id", async (req, res, next) => {
  try {
    if (!req.userId)
      return res
        .status(401)
        .json({
          status: "error",
          message: "Not authenticated",
          code: "UNAUTHORIZED",
        });

    const beat = await prisma.beat.findUnique({
      where: { id: parseInt(req.params.id) },
    });

    if (!beat)
      return res
        .status(404)
        .json({ status: "error", message: "Beat not found", code: "NOT_FOUND" });

    if (beat.userId !== req.userId)
      return res
        .status(403)
        .json({
          status: "error",
          message: "Not authorized",
          code: "FORBIDDEN",
        });

    await prisma.beat.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ status: "ok", message: "Beat deleted" });
  } catch (error) {
    next(error);
  }
});

export default router;
