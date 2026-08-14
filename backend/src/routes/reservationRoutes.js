import express from "express";
import {
  createReservation,
  getAllReservations,
  getReservationById,
  getMyReservations,
  cancelReservation,
} from "../controllers/reservationController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// All reservation endpoints are protected by the protect auth middleware
router.post("/", protect, createReservation);
router.get("/", protect, getAllReservations);
router.get("/my", protect, getMyReservations);
router.get("/:id", protect, getReservationById);
router.patch("/:id/cancel", protect, cancelReservation);

export default router;
