import {
  getAllSlotsModel,
  getSlotByIdModel,
  getSlotByNumberModel,
  getSlotBySensorIdModel,
  createSlotModel,
  updateSlotModel,
  deleteSlotModel,
  getSlotsByStatusModel,
  getSlotsByFloorModel,
  getSlotsByZoneModel
} from "../models/parkingSlotModel.js";
import { validateSlotData, validateSlotId } from "../utils/slotValidation.js";

/**
 * Controller for Parking Slot operations
 */

/**
 * GET /api/slots
 * Get all slots with pagination, search, sorting, and filters
 */
export const getAllSlots = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const search = req.query.search || "";
    const status = req.query.status || "";
    const floor = req.query.floor || "";
    const zone = req.query.zone || "";

    if (page < 1 || limit < 1) {
      return res.status(400).json({
        success: false,
        message: "Page and limit parameters must be greater than 0"
      });
    }

    const { slots, pagination } = await getAllSlotsModel({
      page,
      limit,
      search,
      status,
      floor,
      zone
    });

    res.status(200).json({
      success: true,
      data: slots,
      pagination
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching parking slots",
      error: error.message
    });
  }
};

/**
 * GET /api/slots/:id
 * Get a specific parking slot by ID
 */
export const getSlotById = async (req, res) => {
  try {
    const { id } = req.params;

    const idValidation = validateSlotId(id);
    if (!idValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: idValidation.error
      });
    }

    const slot = await getSlotByIdModel(id);
    if (!slot) {
      return res.status(404).json({
        success: false,
        message: `Parking slot with ID ${id} not found`
      });
    }

    res.status(200).json({
      success: true,
      data: slot
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching parking slot",
      error: error.message
    });
  }
};

/**
 * POST /api/slots
 * Create a new parking slot
 */
export const createSlot = async (req, res) => {
  try {
    const validation = validateSlotData(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.errors
      });
    }

    const { slot_number, floor, zone, status, sensor_id, vehicle_number } = req.body;

    // Check for duplicate slot number
    const duplicateSlot = await getSlotByNumberModel(slot_number);
    if (duplicateSlot) {
      return res.status(409).json({
        success: false,
        message: `Parking slot with slot number '${slot_number}' already exists`
      });
    }

    // Check for duplicate sensor_id if provided
    if (sensor_id) {
      const duplicateSensor = await getSlotBySensorIdModel(sensor_id);
      if (duplicateSensor) {
        return res.status(409).json({
          success: false,
          message: `Sensor ID '${sensor_id}' is already assigned to slot '${duplicateSensor.slot_number}'`
        });
      }
    }

    const newSlot = await createSlotModel({
      slot_number,
      floor: parseInt(floor, 10),
      zone,
      status: status.toLowerCase(),
      sensor_id,
      vehicle_number
    });

    res.status(201).json({
      success: true,
      message: "Parking slot created successfully",
      data: newSlot
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while creating parking slot",
      error: error.message
    });
  }
};

/**
 * PUT /api/slots/:id
 * Update an existing parking slot
 */
export const updateSlot = async (req, res) => {
  try {
    const { id } = req.params;

    const idValidation = validateSlotId(id);
    if (!idValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: idValidation.error
      });
    }

    const existingSlot = await getSlotByIdModel(id);
    if (!existingSlot) {
      return res.status(404).json({
        success: false,
        message: `Parking slot with ID ${id} not found`
      });
    }

    const validation = validateSlotData(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.errors
      });
    }

    const { slot_number, floor, zone, status, sensor_id, vehicle_number } = req.body;

    // Check for duplicate slot number excluding this slot ID
    const duplicateSlot = await getSlotByNumberModel(slot_number, id);
    if (duplicateSlot) {
      return res.status(409).json({
        success: false,
        message: `Parking slot with slot number '${slot_number}' already exists`
      });
    }

    // Check for duplicate sensor_id excluding this slot ID if provided
    if (sensor_id) {
      const duplicateSensor = await getSlotBySensorIdModel(sensor_id, id);
      if (duplicateSensor) {
        return res.status(409).json({
          success: false,
          message: `Sensor ID '${sensor_id}' is already assigned to slot '${duplicateSensor.slot_number}'`
        });
      }
    }

    const updatedSlot = await updateSlotModel(id, {
      slot_number,
      floor: parseInt(floor, 10),
      zone,
      status: status.toLowerCase(),
      sensor_id,
      vehicle_number
    });

    res.status(200).json({
      success: true,
      message: "Parking slot updated successfully",
      data: updatedSlot
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while updating parking slot",
      error: error.message
    });
  }
};

/**
 * DELETE /api/slots/:id
 * Delete a parking slot
 */
export const deleteSlot = async (req, res) => {
  try {
    const { id } = req.params;

    const idValidation = validateSlotId(id);
    if (!idValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: idValidation.error
      });
    }

    const existingSlot = await getSlotByIdModel(id);
    if (!existingSlot) {
      return res.status(404).json({
        success: false,
        message: `Parking slot with ID ${id} not found`
      });
    }

    await deleteSlotModel(id);

    res.status(200).json({
      success: true,
      message: `Parking slot with ID ${id} deleted successfully`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while deleting parking slot",
      error: error.message
    });
  }
};

/**
 * GET /api/slots/status/:status
 * Get slots by status
 */
export const getSlotsByStatus = async (req, res) => {
  try {
    const { status } = req.params;
    const validStatuses = ["available", "occupied", "reserved", "maintenance"];
    
    if (!validStatuses.includes(status.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: `Status must be one of: ${validStatuses.join(", ")}`
      });
    }

    const slots = await getSlotsByStatusModel(status);
    res.status(200).json({
      success: true,
      count: slots.length,
      data: slots
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching parking slots by status",
      error: error.message
    });
  }
};

/**
 * GET /api/slots/floor/:floor
 * Get slots by floor
 */
export const getSlotsByFloor = async (req, res) => {
  try {
    const { floor } = req.params;
    const floorNum = Number(floor);

    if (isNaN(floorNum) || !Number.isInteger(floorNum) || floorNum < 0) {
      return res.status(400).json({
        success: false,
        message: "Floor must be a non-negative integer"
      });
    }

    const slots = await getSlotsByFloorModel(floor);
    res.status(200).json({
      success: true,
      count: slots.length,
      data: slots
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching parking slots by floor",
      error: error.message
    });
  }
};

/**
 * GET /api/slots/zone/:zone
 * Get slots by zone
 */
export const getSlotsByZone = async (req, res) => {
  try {
    const { zone } = req.params;

    if (!zone || zone.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Zone parameter is required"
      });
    }

    const slots = await getSlotsByZoneModel(zone);
    res.status(200).json({
      success: true,
      count: slots.length,
      data: slots
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching parking slots by zone",
      error: error.message
    });
  }
};
