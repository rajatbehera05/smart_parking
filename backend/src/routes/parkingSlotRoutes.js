import express from "express";
import {
  getAllSlots,
  getSlotById,
  createSlot,
  updateSlot,
  deleteSlot,
  getSlotsByStatus,
  getSlotsByFloor,
  getSlotsByZone
} from "../controllers/parkingSlotController.js";

const router = express.Router();

// GET all slots with pagination, filters, and search
router.get("/", getAllSlots);

// GET slots by status
router.get("/status/:status", getSlotsByStatus);

// GET slots by floor
router.get("/floor/:floor", getSlotsByFloor);

// GET slots by zone
router.get("/zone/:zone", getSlotsByZone);

// GET slot by ID
router.get("/:id", getSlotById);

// POST create slot
router.post("/", createSlot);

// PUT update slot
router.put("/:id", updateSlot);

// DELETE slot
router.delete("/:id", deleteSlot);

export default router;
