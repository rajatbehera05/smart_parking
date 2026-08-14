// Validation utility functions
export const validateSlotNumber = (slotNumber) => {
  if (!slotNumber || slotNumber.toString().trim() === "") {
    return { isValid: false, error: "Slot number is required" };
  }
  return { isValid: true };
};

export const validateFloor = (floor) => {
  if (floor === null || floor === undefined || floor.toString().trim() === "") {
    return { isValid: false, error: "Floor is required" };
  }
  if (isNaN(floor) || floor < 0) {
    return { isValid: false, error: "Floor must be a non-negative number" };
  }
  return { isValid: true };
};

export const validateZone = (zone) => {
  if (!zone || zone.toString().trim() === "") {
    return { isValid: false, error: "Zone is required" };
  }
  return { isValid: true };
};

export const validateStatus = (status) => {
  const validStatuses = ["available", "occupied", "reserved", "maintenance"];
  if (!status) {
    return { isValid: false, error: "Status is required" };
  }
  if (!validStatuses.includes(status.toLowerCase())) {
    return {
      isValid: false,
      error: `Status must be one of: ${validStatuses.join(", ")}`,
    };
  }
  return { isValid: true };
};

export const validateSensorId = (sensorId) => {
  // sensorId is optional
  if (sensorId && isNaN(sensorId)) {
    return { isValid: false, error: "Sensor ID must be a number" };
  }
  return { isValid: true };
};

export const validateVehicleNumber = (vehicleNumber) => {
  // vehicleNumber is optional (nullable)
  if (vehicleNumber && vehicleNumber.toString().trim() !== "") {
    // Basic validation - should match vehicle number format
    // You can enhance this based on your requirement
    if (vehicleNumber.toString().trim().length > 20) {
      return {
        isValid: false,
        error: "Vehicle number cannot exceed 20 characters",
      };
    }
  }
  return { isValid: true };
};

export const validateId = (id) => {
  if (!id || isNaN(id)) {
    return { isValid: false, error: "Valid ID is required" };
  }
  return { isValid: true };
};

export const validateSlotInput = (data) => {
  const errors = [];

  const slotValidation = validateSlotNumber(data.slot_number);
  if (!slotValidation.isValid) errors.push(slotValidation.error);

  const floorValidation = validateFloor(data.floor);
  if (!floorValidation.isValid) errors.push(floorValidation.error);

  const zoneValidation = validateZone(data.zone);
  if (!zoneValidation.isValid) errors.push(zoneValidation.error);

  const statusValidation = validateStatus(data.status);
  if (!statusValidation.isValid) errors.push(statusValidation.error);

  const sensorValidation = validateSensorId(data.sensor_id);
  if (!sensorValidation.isValid) errors.push(sensorValidation.error);

  const vehicleValidation = validateVehicleNumber(data.vehicle_number);
  if (!vehicleValidation.isValid) errors.push(vehicleValidation.error);

  return {
    isValid: errors.length === 0,
    errors,
  };
};
