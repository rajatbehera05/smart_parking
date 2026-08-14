import {
  getAllSensorsModel,
  getSensorByIdModel,
  getSensorBySensorIdModel,
  getSensorBySlotIdModel,
  createSensorModel,
  updateSensorModel,
  deleteSensorModel,
  patchSensorStatusModel,
  patchSensorHeartbeatModel
} from "../models/sensorModel.js";
import { validateSensorData, validateSensorIdParam } from "../utils/sensorValidation.js";
import { createNotificationModel } from "../models/notificationModel.js";
import pool from "../config/database.js";

/**
 * Controller for Sensor Operations
 */

/**
 * GET /api/sensors
 * Get all sensors with optional query filters (status, occupancy_status)
 */
export const getSensors = async (req, res) => {
  try {
    const { status, occupancy_status } = req.query;
    const sensors = await getAllSensorsModel({ status, occupancy_status });

    res.status(200).json({
      success: true,
      count: sensors.length,
      data: sensors
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching sensors",
      error: error.message
    });
  }
};

/**
 * GET /api/sensors/:id
 * Get a specific sensor by numeric ID
 */
export const getSensor = async (req, res) => {
  try {
    const { id } = req.params;

    const idValidation = validateSensorIdParam(id);
    if (!idValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: idValidation.error
      });
    }

    const sensor = await getSensorByIdModel(id);
    if (!sensor) {
      return res.status(404).json({
        success: false,
        message: `Sensor with ID ${id} not found`
      });
    }

    res.status(200).json({
      success: true,
      data: sensor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching sensor",
      error: error.message
    });
  }
};

/**
 * POST /api/sensors
 * Create a new sensor
 */
export const addSensor = async (req, res) => {
  try {
    const validation = validateSensorData(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.errors
      });
    }

    const {
      sensor_id,
      slot_id,
      sensor_type,
      status,
      occupancy_status,
      battery_level,
      signal_strength
    } = req.body;

    // Check for duplicate sensor_id string
    const duplicateSensorId = await getSensorBySensorIdModel(sensor_id);
    if (duplicateSensorId) {
      return res.status(409).json({
        success: false,
        message: `Sensor with sensor_id '${sensor_id}' already exists`
      });
    }

    // Check for duplicate slot_id association
    if (slot_id) {
      const duplicateSlot = await getSensorBySlotIdModel(slot_id);
      if (duplicateSlot) {
        return res.status(409).json({
          success: false,
          message: `Slot ID '${slot_id}' is already assigned to sensor '${duplicateSlot.sensor_id}'`
        });
      }
    }

    const newSensor = await createSensorModel({
      sensor_id,
      slot_id,
      sensor_type,
      status: status || "offline",
      occupancy_status: occupancy_status || "available",
      battery_level,
      signal_strength
    });

    res.status(201).json({
      success: true,
      message: "Sensor created successfully",
      data: newSensor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while creating sensor",
      error: error.message
    });
  }
};

/**
 * PUT /api/sensors/:id
 * Update an existing sensor
 */
export const editSensor = async (req, res) => {
  try {
    const { id } = req.params;

    const idValidation = validateSensorIdParam(id);
    if (!idValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: idValidation.error
      });
    }

    const existingSensor = await getSensorByIdModel(id);
    if (!existingSensor) {
      return res.status(404).json({
        success: false,
        message: `Sensor with ID ${id} not found`
      });
    }

    const validation = validateSensorData(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.errors
      });
    }

    const {
      sensor_id,
      slot_id,
      sensor_type,
      status,
      occupancy_status,
      battery_level,
      signal_strength
    } = req.body;

    // Check for duplicate sensor_id excluding this ID
    const duplicateSensorId = await getSensorBySensorIdModel(sensor_id, id);
    if (duplicateSensorId) {
      return res.status(409).json({
        success: false,
        message: `Sensor with sensor_id '${sensor_id}' already exists`
      });
    }

    // Check for duplicate slot_id association excluding this ID
    if (slot_id) {
      const duplicateSlot = await getSensorBySlotIdModel(slot_id, id);
      if (duplicateSlot) {
        return res.status(409).json({
          success: false,
          message: `Slot ID '${slot_id}' is already assigned to sensor '${duplicateSlot.sensor_id}'`
        });
      }
    }

    const updatedSensor = await updateSensorModel(id, {
      sensor_id,
      slot_id,
      sensor_type,
      status: status || "offline",
      occupancy_status: occupancy_status || "available",
      battery_level,
      signal_strength
    });

    res.status(200).json({
      success: true,
      message: "Sensor updated successfully",
      data: updatedSensor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while updating sensor",
      error: error.message
    });
  }
};

/**
 * DELETE /api/sensors/:id
 * Delete a sensor
 */
export const removeSensor = async (req, res) => {
  try {
    const { id } = req.params;

    const idValidation = validateSensorIdParam(id);
    if (!idValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: idValidation.error
      });
    }

    const existingSensor = await getSensorByIdModel(id);
    if (!existingSensor) {
      return res.status(404).json({
        success: false,
        message: `Sensor with ID ${id} not found`
      });
    }

    await deleteSensorModel(id);

    res.status(200).json({
      success: true,
      message: `Sensor with ID ${id} deleted successfully`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while deleting sensor",
      error: error.message
    });
  }
};

/**
 * GET /api/sensors/online
 * Fetch online sensors
 */
export const getOnlineSensors = async (req, res) => {
  try {
    const sensors = await getAllSensorsModel({ status: "online" });
    res.status(200).json({
      success: true,
      count: sensors.length,
      data: sensors
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching online sensors",
      error: error.message
    });
  }
};

/**
 * GET /api/sensors/offline
 * Fetch offline sensors
 */
export const getOfflineSensors = async (req, res) => {
  try {
    const sensors = await getAllSensorsModel({ status: "offline" });
    res.status(200).json({
      success: true,
      count: sensors.length,
      data: sensors
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching offline sensors",
      error: error.message
    });
  }
};

/**
 * GET /api/sensors/slot/:slotId
 * Get sensor associated with slotId
 */
export const getSensorBySlot = async (req, res) => {
  try {
    const { slotId } = req.params;
    const idValidation = validateSensorIdParam(slotId);
    if (!idValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: "Valid Slot ID is required"
      });
    }

    const sensor = await getSensorBySlotIdModel(slotId);
    if (!sensor) {
      return res.status(404).json({
        success: false,
        message: `No sensor found associated with Slot ID ${slotId}`
      });
    }

    res.status(200).json({
      success: true,
      data: sensor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching sensor by Slot ID",
      error: error.message
    });
  }
};

/**
 * PATCH /api/sensors/:id/status
 * Update only the status of the sensor
 */
export const updateSensorStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const idValidation = validateSensorIdParam(id);
    if (!idValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: idValidation.error
      });
    }

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status field is required"
      });
    }

    const validStatuses = ["online", "offline", "maintenance"];
    if (!validStatuses.includes(status.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: `Status must be one of: ${validStatuses.join(", ")}`
      });
    }

    const existingSensor = await getSensorByIdModel(id);
    if (!existingSensor) {
      return res.status(404).json({
        success: false,
        message: `Sensor with ID ${id} not found`
      });
    }

    const updatedSensor = await patchSensorStatusModel(id, status);

    if (status.toLowerCase() === "offline") {
      try {
        const admins = await pool.query("SELECT id FROM users WHERE role IN ('admin', 'operator')");
        for (const row of admins.rows) {
          await createNotificationModel({
            user_id: row.id,
            title: "Sensor Offline Alert",
            message: `Sensor ${existingSensor.sensor_id} has gone offline.`,
            type: "sensor",
            priority: "high",
          });
        }
      } catch (err) {
        console.error("Alert notification failed:", err);
      }
    }

    res.status(200).json({
      success: true,
      message: "Sensor status updated successfully",
      data: updatedSensor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while updating sensor status",
      error: error.message
    });
  }
};

/**
 * PATCH /api/sensors/:id/heartbeat
 * Heartbeat API (to prepare for ESP32)
 */
export const updateSensorHeartbeat = async (req, res) => {
  try {
    const { id } = req.params;
    const { battery_level, signal_strength, occupancy_status } = req.body;

    const idValidation = validateSensorIdParam(id);
    if (!idValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: idValidation.error
      });
    }

    // Validation checks
    if (battery_level !== undefined && battery_level !== null) {
      const battery = Number(battery_level);
      if (isNaN(battery) || battery < 0 || battery > 100) {
        return res.status(400).json({
          success: false,
          message: "Battery level must be an integer between 0 and 100"
        });
      }
    }

    if (signal_strength !== undefined && signal_strength !== null) {
      const signal = Number(signal_strength);
      if (isNaN(signal)) {
        return res.status(400).json({
          success: false,
          message: "Signal strength must be a valid integer"
        });
      }
    }

    if (occupancy_status) {
      const validOccupancy = ["occupied", "available"];
      if (!validOccupancy.includes(occupancy_status.toLowerCase())) {
        return res.status(400).json({
          success: false,
          message: `Occupancy status must be one of: ${validOccupancy.join(", ")}`
        });
      }
    }

    const existingSensor = await getSensorByIdModel(id);
    if (!existingSensor) {
      return res.status(404).json({
        success: false,
        message: `Sensor with ID ${id} not found`
      });
    }

    const updatedSensor = await patchSensorHeartbeatModel(id, {
      battery_level,
      signal_strength,
      occupancy_status
    });

    if (battery_level !== undefined && battery_level !== null && Number(battery_level) < 20) {
      try {
        const admins = await pool.query("SELECT id FROM users WHERE role IN ('admin', 'operator')");
        for (const row of admins.rows) {
          await createNotificationModel({
            user_id: row.id,
            title: "Sensor Low Battery Alert",
            message: `Sensor ${existingSensor.sensor_id} battery is critical (${battery_level}%).`,
            type: "sensor",
            priority: "critical",
          });
        }
      } catch (err) {
        console.error("Battery alert notification failed:", err);
      }
    }

    res.status(200).json({
      success: true,
      message: "Sensor heartbeat received successfully",
      data: updatedSensor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while processing sensor heartbeat",
      error: error.message
    });
  }
};
