import express from "express";
import {
  updateSensorState,
  getIoTSensors,
  getIoTSensorStatus,
} from "../controllers/iotController.js";
import { iotProtect } from "../middleware/iotAuthMiddleware.js";

const router = express.Router();

// All IoT routes are protected by the iotProtect api key validation middleware
router.post("/sensor/update", iotProtect, updateSensorState);
router.get("/sensors", iotProtect, getIoTSensors);
router.get("/sensors/:id/status", iotProtect, getIoTSensorStatus);

export default router;
