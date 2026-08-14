import {
  getAllSessionsModel,
  getSessionByIdModel,
  startSessionModel,
  endSessionModel,
  deleteSessionModel,
  getActiveSessionByVehicleIdModel
} from "../models/parkingSessionModel.js";
import { getVehicleByIdModel } from "../models/vehicleModel.js";
import { getSlotByIdModel, updateSlotModel } from "../models/parkingSlotModel.js";
import { validateId } from "../utils/validation.js";
import { createNotificationModel } from "../models/notificationModel.js";

/**
 * Controller for Parking Session operations
 */

/**
 * GET /api/sessions
 * Get all parking sessions with optional filters (status, vehicle_id, slot_id) and pagination
 */
export const getSessions = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const status = req.query.status || "";
    const vehicle_id = req.query.vehicle_id || "";
    const slot_id = req.query.slot_id || "";

    if (page < 1 || limit < 1) {
      return res.status(400).json({
        success: false,
        message: "Page and limit parameters must be greater than 0"
      });
    }

    const { sessions, pagination } = await getAllSessionsModel({
      page,
      limit,
      status,
      vehicle_id,
      slot_id
    });

    res.status(200).json({
      success: true,
      data: sessions,
      pagination
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching parking sessions",
      error: error.message
    });
  }
};

/**
 * GET /api/sessions/:id
 * Get a specific parking session by ID
 */
export const getSession = async (req, res) => {
  try {
    const { id } = req.params;

    const idValidation = validateId(id);
    if (!idValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: idValidation.error
      });
    }

    const session = await getSessionByIdModel(id);
    if (!session) {
      return res.status(404).json({
        success: false,
        message: `Parking session with ID ${id} not found`
      });
    }

    res.status(200).json({
      success: true,
      data: session
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching parking session",
      error: error.message
    });
  }
};

/**
 * POST /api/sessions/start
 * Start a new parking session
 */
export const startSession = async (req, res) => {
  try {
    const { vehicle_id, slot_id, user_id } = req.body;

    // Validate vehicle_id
    const vehicleIdValidation = validateId(vehicle_id);
    if (!vehicleIdValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: `Invalid vehicle_id: ${vehicleIdValidation.error}`
      });
    }

    // Validate slot_id
    const slotIdValidation = validateId(slot_id);
    if (!slotIdValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: `Invalid slot_id: ${slotIdValidation.error}`
      });
    }

    // Check vehicle existence
    const vehicle = await getVehicleByIdModel(vehicle_id);
    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: `Vehicle with ID ${vehicle_id} not found`
      });
    }

    // Check slot existence
    const slot = await getSlotByIdModel(slot_id);
    if (!slot) {
      return res.status(404).json({
        success: false,
        message: `Parking slot with ID ${slot_id} not found`
      });
    }

    // Prevent starting a session if the slot is not available (occupied, reserved, maintenance)
    if (slot.status !== "available") {
      return res.status(400).json({
        success: false,
        message: `Parking slot ${slot.slot_number} is currently ${slot.status} and cannot be used`
      });
    }

    // Prevent starting a session if the vehicle already has an active session
    const activeSession = await getActiveSessionByVehicleIdModel(vehicle_id);
    if (activeSession) {
      return res.status(400).json({
        success: false,
        message: `Vehicle ${vehicle.vehicle_number} already has an active parking session`
      });
    }

    // Start session in DB
    const newSession = await startSessionModel({
      vehicle_id,
      slot_id,
      user_id: user_id || null
    });

    // Mark slot occupied when a session starts
    await updateSlotModel(slot_id, {
      slot_number: slot.slot_number,
      floor: slot.floor,
      zone: slot.zone,
      status: "occupied",
      sensor_id: slot.sensor_id,
      vehicle_number: vehicle.vehicle_number
    });

    // Create notification if user_id is linked
    if (newSession.user_id) {
      await createNotificationModel({
        user_id: newSession.user_id,
        title: "Parking Session Started",
        message: `Your parking session for slot ${slot.slot_number} has started.`,
        type: "parking",
        priority: "low",
      });
    }

    res.status(201).json({
      success: true,
      message: "Parking session started successfully",
      data: newSession
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while starting parking session",
      error: error.message
    });
  }
};

/**
 * PATCH /api/sessions/:id/end
 * End an active parking session
 */
export const endSession = async (req, res) => {
  try {
    const { id } = req.params;

    const idValidation = validateId(id);
    if (!idValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: idValidation.error
      });
    }

    const session = await getSessionByIdModel(id);
    if (!session) {
      return res.status(404).json({
        success: false,
        message: `Parking session with ID ${id} not found`
      });
    }

    if (session.status === "completed") {
      return res.status(400).json({
        success: false,
        message: "Parking session has already been completed"
      });
    }

    const end_time = new Date();
    const start_time = new Date(session.start_time);
    
    // Calculate duration in minutes (minimum of 1 minute)
    const duration = Math.max(1, Math.ceil((end_time - start_time) / (1000 * 60)));
    
    // Calculate amount: standard rate of $5.00 per hour (or fraction thereof)
    const ratePerHour = 5.00;
    const durationHours = Math.ceil(duration / 60);
    const amount = parseFloat((durationHours * ratePerHour).toFixed(2));

    // End session in DB
    const updatedSession = await endSessionModel(id, {
      end_time,
      duration,
      amount
    });

    // Mark slot available when the session ends
    const slot = await getSlotByIdModel(session.slot_id);
    if (slot) {
      await updateSlotModel(session.slot_id, {
        slot_number: slot.slot_number,
        floor: slot.floor,
        zone: slot.zone,
        status: "available",
        sensor_id: slot.sensor_id,
        vehicle_number: null
      });
    }

    // Create notification if user_id is linked
    if (session.user_id) {
      await createNotificationModel({
        user_id: session.user_id,
        title: "Parking Session Ended",
        message: `Your parking session for slot ${slot ? slot.slot_number : "parking slot"} has ended. Duration: ${duration} mins. Fee: $${amount}.`,
        type: "parking",
        priority: "low",
      });
    }

    res.status(200).json({
      success: true,
      message: "Parking session ended successfully",
      data: updatedSession
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while ending parking session",
      error: error.message
    });
  }
};

/**
 * DELETE /api/sessions/:id
 * Delete a parking session record
 */
export const removeSession = async (req, res) => {
  try {
    const { id } = req.params;

    const idValidation = validateId(id);
    if (!idValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: idValidation.error
      });
    }

    const session = await getSessionByIdModel(id);
    if (!session) {
      return res.status(404).json({
        success: false,
        message: `Parking session with ID ${id} not found`
      });
    }

    // If active, free the slot first
    if (session.status === "active") {
      const slot = await getSlotByIdModel(session.slot_id);
      if (slot) {
        await updateSlotModel(session.slot_id, {
          slot_number: slot.slot_number,
          floor: slot.floor,
          zone: slot.zone,
          status: "available",
          sensor_id: slot.sensor_id,
          vehicle_number: null
        });
      }
    }

    await deleteSessionModel(id);

    res.status(200).json({
      success: true,
      message: `Parking session with ID ${id} deleted successfully`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while deleting parking session",
      error: error.message
    });
  }
};
