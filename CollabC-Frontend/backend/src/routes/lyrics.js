import express from "express";
import { PrismaClient } from "@prisma/client";
import { body, validationResult, query } from "express-validator";

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/lyrics
router.get(
  "/",
  query("page").optional().isInt({ min: 1 }).toInt(),
  query("perPage").optional().isInt({ min: 1, max: 100 }).toInt(),
  async (req, res, next) => {
    try {
      const page = req.query.page || 1;
      const perPage = req.query.perPage || 20;
      const skip = (page - 1) * perPage;
      const q = (req.query.q || "").toLowerCase();

      let where = {};
      if (q) {
        where = {
          OR: [
            { title: { contains: q, mode: "insensitive" } },
            { artist: { contains: q, mode: "insensitive" } },
            { description: { contains: q, mode: "insensitive" } },
          ],
        };
      }

      const total = await prisma.lyric.count({ where });
      const lyrics = await prisma.lyric.findMany({
        where,
        skip,
        take: perPage,
        include: { user: { select: { id: true, name: true } } },
        orderBy: { createdAt: "desc" },
      });

      res.json({
        status: "ok",
        data: lyrics,
        meta: { page, perPage, total, totalPages: Math.ceil(total / perPage) },
      });
    } catch (error) {
      next(error);
    }
  }
);

// GET /api/lyrics/:id
router.get("/:id", async (req, res, next) => {
  try {
    const lyric = await prisma.lyric.findUnique({
      where: { id: parseInt(req.params.id) },
      include: { user: { select: { id: true, name: true } } },
    });
    if (!lyric)
      return res
        .status(404)
        .json({ status: "error", message: "Lyric not found", code: "NOT_FOUND" });
    res.json({ status: "ok", data: lyric });
  } catch (error) {
    next(error);
  }
});

// POST /api/lyrics (protected)
router.post(
  "/",
  [
    body("title").notEmpty().withMessage("Title is required"),
    body("artist").notEmpty().withMessage("Artist is required"),
    body("description").notEmpty().withMessage("Description is required"),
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

      const { title, artist, description } = req.body;
      const lyric = await prisma.lyric.create({
        data: { title, artist, description, userId: req.userId },
        include: { user: { select: { id: true, name: true } } },
      });

      res
        .status(201)
        .json({ status: "ok", data: lyric });
    } catch (error) {
      next(error);
    }
  }
);

// DELETE /api/lyrics/:id (protected)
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

    const lyric = await prisma.lyric.findUnique({
      where: { id: parseInt(req.params.id) },
    });

    if (!lyric)
      return res
        .status(404)
        .json({ status: "error", message: "Lyric not found", code: "NOT_FOUND" });

    if (lyric.userId !== req.userId)
      return res
        .status(403)
        .json({
          status: "error",
          message: "Not authorized",
          code: "FORBIDDEN",
        });

    await prisma.lyric.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ status: "ok", message: "Lyric deleted" });
  } catch (error) {
    next(error);
  }
});

export default router;
