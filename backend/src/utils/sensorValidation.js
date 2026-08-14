/**
 * Validation functions for Sensor requests
 */

export const validateSensorData = (data) => {
  const errors = [];

  if (data.sensor_id === undefined || data.sensor_id === null || data.sensor_id.toString().trim() === "") {
    errors.push("Sensor ID is required");
  } else if (data.sensor_id.toString().length > 100) {
    errors.push("Sensor ID cannot exceed 100 characters");
  }

  if (data.sensor_type === undefined || data.sensor_type === null || data.sensor_type.toString().trim() === "") {
    errors.push("Sensor type is required");
  } else {
    const validTypes = ["IR", "Ultrasonic"];
    if (!validTypes.includes(data.sensor_type)) {
      errors.push(`Sensor type must be one of: ${validTypes.join(", ")}`);
    }
  }

  if (data.slot_id !== undefined && data.slot_id !== null && data.slot_id !== "") {
    const slotIdNum = Number(data.slot_id);
    if (isNaN(slotIdNum) || !Number.isInteger(slotIdNum) || slotIdNum <= 0) {
      errors.push("Slot ID must be a positive integer");
    }
  }

  if (data.status !== undefined && data.status !== null && data.status !== "") {
    const validStatuses = ["online", "offline", "maintenance"];
    if (!validStatuses.includes(data.status.toLowerCase())) {
      errors.push(`Status must be one of: ${validStatuses.join(", ")}`);
    }
  }

  if (data.occupancy_status !== undefined && data.occupancy_status !== null && data.occupancy_status !== "") {
    const validOccupancy = ["occupied", "available"];
    if (!validOccupancy.includes(data.occupancy_status.toLowerCase())) {
      errors.push(`Occupancy status must be one of: ${validOccupancy.join(", ")}`);
    }
  }

  if (data.battery_level !== undefined && data.battery_level !== null && data.battery_level !== "") {
    const battery = Number(data.battery_level);
    if (isNaN(battery) || !Number.isInteger(battery) || battery < 0 || battery > 100) {
      errors.push("Battery level must be an integer between 0 and 100");
    }
  }

  if (data.signal_strength !== undefined && data.signal_strength !== null && data.signal_strength !== "") {
    const signal = Number(data.signal_strength);
    if (isNaN(signal) || !Number.isInteger(signal)) {
      errors.push("Signal strength must be a valid integer");
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

export const validateSensorIdParam = (id) => {
  const idNum = Number(id);
  if (!id || isNaN(idNum) || !Number.isInteger(idNum) || idNum <= 0) {
    return { isValid: false, error: "ID must be a positive integer" };
  }
  return { isValid: true };
};
