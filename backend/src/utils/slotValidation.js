import {
  validateSlotInput,
  validateId,
  validateStatus,
  validateFloor,
  validateZone
} from "./validation.js";

/**
 * Validation middleware or helper for parking slot routes
 */

export const validateSlotData = (data) => {
  const errors = [];
  
  if (data.slot_number === undefined || data.slot_number === null || data.slot_number.toString().trim() === "") {
    errors.push("Slot number is required");
  } else if (data.slot_number.toString().length > 50) {
    errors.push("Slot number cannot exceed 50 characters");
  }

  if (data.floor === undefined || data.floor === null) {
    errors.push("Floor is required");
  } else {
    const floorNum = Number(data.floor);
    if (isNaN(floorNum) || !Number.isInteger(floorNum) || floorNum < 0) {
      errors.push("Floor must be a non-negative integer");
    }
  }

  if (data.zone === undefined || data.zone === null || data.zone.toString().trim() === "") {
    errors.push("Zone is required");
  } else if (data.zone.toString().length > 50) {
    errors.push("Zone cannot exceed 50 characters");
  }

  const validStatuses = ["available", "occupied", "reserved", "maintenance"];
  if (data.status === undefined || data.status === null || data.status.toString().trim() === "") {
    errors.push("Status is required");
  } else if (!validStatuses.includes(data.status.toString().toLowerCase())) {
    errors.push(`Status must be one of: ${validStatuses.join(", ")}`);
  }

  if (data.sensor_id !== undefined && data.sensor_id !== null && data.sensor_id !== "") {
    const sensorIdNum = Number(data.sensor_id);
    if (isNaN(sensorIdNum) || !Number.isInteger(sensorIdNum) || sensorIdNum <= 0) {
      errors.push("Sensor ID must be a positive integer");
    }
  }

  if (data.vehicle_number !== undefined && data.vehicle_number !== null && data.vehicle_number !== "") {
    if (data.vehicle_number.toString().trim().length > 20) {
      errors.push("Vehicle number cannot exceed 20 characters");
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

export const validateSlotId = (id) => {
  const idNum = Number(id);
  if (!id || isNaN(idNum) || !Number.isInteger(idNum) || idNum <= 0) {
    return { isValid: false, error: "ID must be a positive integer" };
  }
  return { isValid: true };
};
