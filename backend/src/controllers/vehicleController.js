import {
  getAllVehiclesModel,
  getVehicleByIdModel,
  getVehicleByNumberModel,
  getVehicleByRfidModel,
  createVehicleModel,
  updateVehicleModel,
  deleteVehicleModel,
  getVehiclesByTypeModel
} from "../models/vehicleModel.js";
import { validateVehicleData, validateVehicleIdParam } from "../utils/vehicleValidation.js";

/**
 * Controller for Vehicle operations
 */

/**
 * GET /api/vehicles
 * Get all vehicles with optional filters (search, type) and pagination
 */
export const getVehicles = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const search = req.query.search || "";
    const type = req.query.type || "";

    if (page < 1 || limit < 1) {
      return res.status(400).json({
        success: false,
        message: "Page and limit parameters must be greater than 0"
      });
    }

    const { vehicles, pagination } = await getAllVehiclesModel({
      page,
      limit,
      search,
      type
    });

    res.status(200).json({
      success: true,
      data: vehicles,
      pagination
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching vehicles",
      error: error.message
    });
  }
};

/**
 * GET /api/vehicles/:id
 * Get a specific vehicle by numeric ID
 */
export const getVehicle = async (req, res) => {
  try {
    const { id } = req.params;

    const idValidation = validateVehicleIdParam(id);
    if (!idValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: idValidation.error
      });
    }

    const vehicle = await getVehicleByIdModel(id);
    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: `Vehicle with ID ${id} not found`
      });
    }

    res.status(200).json({
      success: true,
      data: vehicle
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching vehicle",
      error: error.message
    });
  }
};

/**
 * POST /api/vehicles
 * Register a new vehicle
 */
export const addVehicle = async (req, res) => {
  try {
    const validation = validateVehicleData(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.errors
      });
    }

    const {
      vehicle_number,
      owner_name,
      owner_phone,
      vehicle_type,
      vehicle_brand,
      vehicle_model,
      vehicle_color,
      rfid_tag
    } = req.body;

    // Check for duplicate vehicle_number
    const duplicateNumber = await getVehicleByNumberModel(vehicle_number);
    if (duplicateNumber) {
      return res.status(409).json({
        success: false,
        message: `Vehicle with vehicle_number '${vehicle_number}' already exists`
      });
    }

    // Check for duplicate rfid_tag if provided
    if (rfid_tag) {
      const duplicateRfid = await getVehicleByRfidModel(rfid_tag);
      if (duplicateRfid) {
        return res.status(409).json({
          success: false,
          message: `RFID tag '${rfid_tag}' is already assigned to vehicle '${duplicateRfid.vehicle_number}'`
        });
      }
    }

    const newVehicle = await createVehicleModel({
      vehicle_number,
      owner_name,
      owner_phone,
      vehicle_type,
      vehicle_brand,
      vehicle_model,
      vehicle_color,
      rfid_tag
    });

    res.status(201).json({
      success: true,
      message: "Vehicle registered successfully",
      data: newVehicle
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while registering vehicle",
      error: error.message
    });
  }
};

/**
 * PUT /api/vehicles/:id
 * Update an existing vehicle's record
 */
export const editVehicle = async (req, res) => {
  try {
    const { id } = req.params;

    const idValidation = validateVehicleIdParam(id);
    if (!idValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: idValidation.error
      });
    }

    const existingVehicle = await getVehicleByIdModel(id);
    if (!existingVehicle) {
      return res.status(404).json({
        success: false,
        message: `Vehicle with ID ${id} not found`
      });
    }

    const validation = validateVehicleData(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.errors
      });
    }

    const {
      vehicle_number,
      owner_name,
      owner_phone,
      vehicle_type,
      vehicle_brand,
      vehicle_model,
      vehicle_color,
      rfid_tag
    } = req.body;

    // Check duplicate vehicle number excluding this ID
    const duplicateNumber = await getVehicleByNumberModel(vehicle_number, id);
    if (duplicateNumber) {
      return res.status(409).json({
        success: false,
        message: `Vehicle with vehicle_number '${vehicle_number}' already exists`
      });
    }

    // Check duplicate RFID tag excluding this ID
    if (rfid_tag) {
      const duplicateRfid = await getVehicleByRfidModel(rfid_tag, id);
      if (duplicateRfid) {
        return res.status(409).json({
          success: false,
          message: `RFID tag '${rfid_tag}' is already assigned to vehicle '${duplicateRfid.vehicle_number}'`
        });
      }
    }

    const updatedVehicle = await updateVehicleModel(id, {
      vehicle_number,
      owner_name,
      owner_phone,
      vehicle_type,
      vehicle_brand,
      vehicle_model,
      vehicle_color,
      rfid_tag
    });

    res.status(200).json({
      success: true,
      message: "Vehicle updated successfully",
      data: updatedVehicle
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while updating vehicle",
      error: error.message
    });
  }
};

/**
 * DELETE /api/vehicles/:id
 * Delete a vehicle's record
 */
export const removeVehicle = async (req, res) => {
  try {
    const { id } = req.params;

    const idValidation = validateVehicleIdParam(id);
    if (!idValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: idValidation.error
      });
    }

    const existingVehicle = await getVehicleByIdModel(id);
    if (!existingVehicle) {
      return res.status(404).json({
        success: false,
        message: `Vehicle with ID ${id} not found`
      });
    }

    await deleteVehicleModel(id);

    res.status(200).json({
      success: true,
      message: `Vehicle with ID ${id} deleted successfully`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while deleting vehicle",
      error: error.message
    });
  }
};

/**
 * GET /api/vehicles/search?number=
 * Search a vehicle by exact vehicle_number string
 */
export const searchVehicleByNumber = async (req, res) => {
  try {
    const { number } = req.query;

    if (!number || number.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Search query parameter 'number' is required"
      });
    }

    const vehicle = await getVehicleByNumberModel(number);
    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: `Vehicle with vehicle_number '${number}' not found`
      });
    }

    res.status(200).json({
      success: true,
      data: vehicle
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while searching vehicle",
      error: error.message
    });
  }
};

/**
 * GET /api/vehicles/type/:type
 * Filter vehicles by vehicle_type
 */
export const getVehiclesByType = async (req, res) => {
  try {
    const { type } = req.params;
    const validTypes = ["Car", "Bike", "EV", "Truck"];

    // Make type search case-insensitive for parameter match
    const matchedType = validTypes.find(t => t.toLowerCase() === type.toLowerCase());

    if (!matchedType) {
      return res.status(400).json({
        success: false,
        message: `Vehicle type must be one of: ${validTypes.join(", ")}`
      });
    }

    const vehicles = await getVehiclesByTypeModel(matchedType);

    res.status(200).json({
      success: true,
      count: vehicles.length,
      data: vehicles
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching vehicles by type",
      error: error.message
    });
  }
};
