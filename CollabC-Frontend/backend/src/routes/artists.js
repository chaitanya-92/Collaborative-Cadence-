import express from "express";
import { PrismaClient } from "@prisma/client";
import { body, validationResult } from "express-validator";

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/artists/top
router.get("/top", async (req, res, next) => {
  try {
    const artists = await prisma.artist.findMany({ take: 10 });
    res.json({ status: "ok", data: artists });
  } catch (error) {
    next(error);
  }
});

// GET /api/artists/search
router.get("/search", async (req, res, next) => {
  try {
    const q = (req.query.query || "").toLowerCase();
    const artists = await prisma.artist.findMany({
      where: {
        name: { contains: q, mode: "insensitive" },
      },
    });
    res.json({ status: "ok", data: artists });
  } catch (error) {
    next(error);
  }
});

// GET /api/artists/:id
router.get("/:id", async (req, res, next) => {
  try {
    const artist = await prisma.artist.findUnique({
      where: { id: parseInt(req.params.id) },
    });
    if (!artist)
      return res
        .status(404)
        .json({ status: "error", message: "Artist not found", code: "NOT_FOUND" });
    res.json({ status: "ok", data: artist });
  } catch (error) {
    next(error);
  }
});

// POST /api/artists (protected)
router.post(
  "/",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("genre").notEmpty().withMessage("Genre is required"),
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

      const { name, genre, bio, thumbnailUrl } = req.body;
      const artist = await prisma.artist.create({
        data: { name, genre, bio, thumbnailUrl },
      });

      res
        .status(201)
        .json({ status: "ok", data: artist });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
