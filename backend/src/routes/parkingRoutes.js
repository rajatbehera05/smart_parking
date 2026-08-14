import express from "express";

import {
  getParkingSlots,
  getParkingSlot,
  addParkingSlot,
  editParkingSlot,
  removeParkingSlot,
  getStatistics,
  getAvailableSlots,
} from "../controllers/parkingController.js";

const router = express.Router();

/**
 * Parking Slot Management Routes
 */

// GET statistics (must be before /:id route)
router.get("/statistics", getStatistics);

// GET available slots by zone (must be before /:id route)
router.get("/available/:zone", getAvailableSlots);

// GET all slots
router.get("/", getParkingSlots);

// GET slot by ID
router.get("/:id", getParkingSlot);

// POST create new slot
router.post("/", addParkingSlot);

// PUT update slot
router.put("/:id", editParkingSlot);

// DELETE slot
router.delete("/:id", removeParkingSlot);

export default router;