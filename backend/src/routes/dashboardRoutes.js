import express from "express";
import {
  getOverview,
  getOccupancy,
  getRecentSessionsList,
  getSensorStatus,
  getRevenue,
  getActivity
} from "../controllers/dashboardController.js";

const router = express.Router();

// GET high-level overview
router.get("/overview", getOverview);

// GET occupancy grouped by floor and zone
router.get("/occupancy", getOccupancy);

// GET recent parking sessions
router.get("/recent-sessions", getRecentSessionsList);

// GET sensor status statistics
router.get("/sensor-status", getSensorStatus);

// GET revenue overview and daily trend
router.get("/revenue", getRevenue);

// GET recent system activities
router.get("/activity", getActivity);

export default router;
