/**
 * Validation functions for Vehicle requests
 */

export const validateVehicleData = (data) => {
  const errors = [];

  if (data.vehicle_number === undefined || data.vehicle_number === null || data.vehicle_number.toString().trim() === "") {
    errors.push("Vehicle number is required");
  } else if (data.vehicle_number.toString().length > 50) {
    errors.push("Vehicle number cannot exceed 50 characters");
  }

  if (data.owner_name === undefined || data.owner_name === null || data.owner_name.toString().trim() === "") {
    errors.push("Owner name is required");
  } else if (data.owner_name.toString().length > 100) {
    errors.push("Owner name cannot exceed 100 characters");
  }

  if (data.owner_phone !== undefined && data.owner_phone !== null && data.owner_phone !== "") {
    if (data.owner_phone.toString().length > 20) {
      errors.push("Owner phone cannot exceed 20 characters");
    }
  }

  if (data.vehicle_type === undefined || data.vehicle_type === null || data.vehicle_type.toString().trim() === "") {
    errors.push("Vehicle type is required");
  } else {
    const validTypes = ["Car", "Bike", "EV", "Truck"];
    if (!validTypes.includes(data.vehicle_type)) {
      errors.push(`Vehicle type must be one of: ${validTypes.join(", ")}`);
    }
  }

  if (data.vehicle_brand !== undefined && data.vehicle_brand !== null && data.vehicle_brand !== "") {
    if (data.vehicle_brand.toString().length > 50) {
      errors.push("Vehicle brand cannot exceed 50 characters");
    }
  }

  if (data.vehicle_model !== undefined && data.vehicle_model !== null && data.vehicle_model !== "") {
    if (data.vehicle_model.toString().length > 50) {
      errors.push("Vehicle model cannot exceed 50 characters");
    }
  }

  if (data.vehicle_color !== undefined && data.vehicle_color !== null && data.vehicle_color !== "") {
    if (data.vehicle_color.toString().length > 30) {
      errors.push("Vehicle color cannot exceed 30 characters");
    }
  }

  if (data.rfid_tag !== undefined && data.rfid_tag !== null && data.rfid_tag !== "") {
    if (data.rfid_tag.toString().length > 100) {
      errors.push("RFID tag cannot exceed 100 characters");
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

export const validateVehicleIdParam = (id) => {
  const idNum = Number(id);
  if (!id || isNaN(idNum) || !Number.isInteger(idNum) || idNum <= 0) {
    return { isValid: false, error: "ID must be a positive integer" };
  }
  return { isValid: true };
};
