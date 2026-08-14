import express from "express";
import {
  getSensors,
  getSensor,
  addSensor,
  editSensor,
  removeSensor,
  getOnlineSensors,
  getOfflineSensors,
  getSensorBySlot,
  updateSensorStatus,
  updateSensorHeartbeat
} from "../controllers/sensorController.js";

const router = express.Router();

// GET all sensors
router.get("/", getSensors);

// GET online sensors
router.get("/online", getOnlineSensors);

// GET offline sensors
router.get("/offline", getOfflineSensors);

// GET sensor by slot ID
router.get("/slot/:slotId", getSensorBySlot);

// GET sensor by database ID
router.get("/:id", getSensor);

// POST create sensor
router.post("/", addSensor);

// PUT update sensor
router.put("/:id", editSensor);

// DELETE sensor
router.delete("/:id", removeSensor);

// PATCH update status only
router.patch("/:id/status", updateSensorStatus);

// PATCH update heartbeat
router.patch("/:id/heartbeat", updateSensorHeartbeat);

export default router;
