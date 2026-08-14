import express from "express";
import {
  getParkingReport,
  getRevenueReport,
  getOccupancyReport,
  getVehicleReport,
  getSensorReport,
  getSummaryReport,
} from "../controllers/reportController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// All report analytics endpoints are protected and checked for role = admin or operator
router.get("/parking", protect, getParkingReport);
router.get("/revenue", protect, getRevenueReport);
router.get("/occupancy", protect, getOccupancyReport);
router.get("/vehicles", protect, getVehicleReport);
router.get("/sensors", protect, getSensorReport);
router.get("/summary", protect, getSummaryReport);

export default router;
