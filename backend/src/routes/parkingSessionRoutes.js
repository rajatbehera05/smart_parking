import express from "express";
import {
  getSessions,
  getSession,
  startSession,
  endSession,
  removeSession
} from "../controllers/parkingSessionController.js";

const router = express.Router();

// GET all parking sessions with filters
router.get("/", getSessions);

// GET single session by ID
router.get("/:id", getSession);

// POST start session
router.post("/start", startSession);

// PATCH end session
router.patch("/:id/end", endSession);

// DELETE session
router.delete("/:id", removeSession);

export default router;
