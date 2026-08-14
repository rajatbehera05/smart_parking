import {
  getAllSlots,
  getSlotById,
  createSlot,
  updateSlot,
  deleteSlot,
} from "../models/parkingModel.js";
import {
  checkSlotNumberExists,
  getAllSlotsWithFilters,
  getSlotStatistics,
  getAvailableSlotsByZone,
} from "../services/slotService.js";
import {
  validateSlotInput,
  validateId,
  validateStatus,
} from "../utils/validation.js";

/**
 * GET /api/slots
 * Get all parking slots with optional filters
 */
export const getParkingSlots = async (req, res) => {
  try {
    const { floor, zone, status } = req.query;
    const filters = {};

    if (floor !== undefined) filters.floor = parseInt(floor);
    if (zone) filters.zone = zone;
    if (status) filters.status = status.toLowerCase();

    let slots;
    if (Object.keys(filters).length > 0) {
      slots = await getAllSlotsWithFilters(filters);
    } else {
      slots = await getAllSlots();
    }

    res.status(200).json({
      success: true,
      count: slots.length,
      data: slots,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching parking slots",
      error: error.message,
    });
  }
};

/**
 * GET /api/slots/:id
 * Get a specific parking slot by ID
 */
export const getParkingSlot = async (req, res) => {
  try {
    const { id } = req.params;

    const validation = validateId(id);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: validation.error,
      });
    }

    const slot = await getSlotById(id);

    if (!slot) {
      return res.status(404).json({
        success: false,
        message: `Parking slot with ID ${id} not found`,
      });
    }

    res.status(200).json({
      success: true,
      data: slot,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching parking slot",
      error: error.message,
    });
  }
};

/**
 * POST /api/slots
 * Create a new parking slot
 */
export const addParkingSlot = async (req, res) => {
  try {
    const { slot_number, floor, zone, status, sensor_id, vehicle_number } =
      req.body;

    // Validate input
    const validation = validateSlotInput({
      slot_number,
      floor,
      zone,
      status,
      sensor_id,
      vehicle_number,
    });

    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: "Validation error",
        errors: validation.errors,
      });
    }

    // Check if slot number already exists
    const exists = await checkSlotNumberExists(slot_number);
    if (exists) {
      return res.status(409).json({
        success: false,
        message: `Slot number '${slot_number}' already exists. Please use a unique slot number.`,
      });
    }

    const slot = await createSlot({
      slot_number,
      floor,
      zone,
      status: status.toLowerCase(),
      sensor_id,
      vehicle_number,
    });

    res.status(201).json({
      success: true,
      message: "Parking slot created successfully",
      data: slot,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating parking slot",
      error: error.message,
    });
  }
};

/**
 * PUT /api/slots/:id
 * Update a parking slot
 */
export const editParkingSlot = async (req, res) => {
  try {
    const { id } = req.params;
    const { slot_number, floor, zone, status, sensor_id, vehicle_number } =
      req.body;

    // Validate ID
    const idValidation = validateId(id);
    if (!idValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: idValidation.error,
      });
    }

    // Check if slot exists
    const existingSlot = await getSlotById(id);
    if (!existingSlot) {
      return res.status(404).json({
        success: false,
        message: `Parking slot with ID ${id} not found`,
      });
    }

    // Validate input
    const validation = validateSlotInput({
      slot_number,
      floor,
      zone,
      status,
      sensor_id,
      vehicle_number,
    });

    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: "Validation error",
        errors: validation.errors,
      });
    }

    // Check if new slot number already exists (exclude current slot)
    if (slot_number !== existingSlot.slot_number) {
      const exists = await checkSlotNumberExists(slot_number, id);
      if (exists) {
        return res.status(409).json({
          success: false,
          message: `Slot number '${slot_number}' already exists. Please use a unique slot number.`,
        });
      }
    }

    const updatedSlot = await updateSlot(id, {
      slot_number,
      floor,
      zone,
      status: status.toLowerCase(),
      sensor_id,
      vehicle_number,
    });

    res.status(200).json({
      success: true,
      message: "Parking slot updated successfully",
      data: updatedSlot,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating parking slot",
      error: error.message,
    });
  }
};

/**
 * DELETE /api/slots/:id
 * Delete a parking slot
 */
export const removeParkingSlot = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID
    const validation = validateId(id);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: validation.error,
      });
    }

    // Check if slot exists
    const slot = await getSlotById(id);
    if (!slot) {
      return res.status(404).json({
        success: false,
        message: `Parking slot with ID ${id} not found`,
      });
    }

    await deleteSlot(id);

    res.status(200).json({
      success: true,
      message: "Parking slot deleted successfully",
      data: { id },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting parking slot",
      error: error.message,
    });
  }
};

/**
 * GET /api/slots/statistics
 * Get parking slot statistics
 */
export const getStatistics = async (req, res) => {
  try {
    const stats = await getSlotStatistics();

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching statistics",
      error: error.message,
    });
  }
};

/**
 * GET /api/slots/available/:zone
 * Get available slots by zone
 */
export const getAvailableSlots = async (req, res) => {
  try {
    const { zone } = req.params;

    if (!zone) {
      return res.status(400).json({
        success: false,
        message: "Zone is required",
      });
    }

    const slots = await getAvailableSlotsByZone(zone);

    res.status(200).json({
      success: true,
      count: slots.length,
      data: slots,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching available slots",
      error: error.message,
    });
  }
};