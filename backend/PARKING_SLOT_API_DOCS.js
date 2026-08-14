/**
 * PARKING SLOT MANAGEMENT MODULE
 * Complete API Documentation and Setup Guide
 */

/**
 * ============================================
 * 1. DATABASE SETUP - SQL QUERIES
 * ============================================
 * 
 * Run these SQL queries in your PostgreSQL database (smart_parking)
 */

/**
 * CREATE TABLE parking_slots
 * 
 * This table stores all parking slot information
 */
export const createTableSQL = `
CREATE TABLE IF NOT EXISTS parking_slots (
  id SERIAL PRIMARY KEY,
  slot_number VARCHAR(50) UNIQUE NOT NULL,
  floor INTEGER NOT NULL,
  zone VARCHAR(50) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'occupied', 'reserved', 'maintenance')),
  sensor_id INTEGER,
  vehicle_number VARCHAR(20),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_parking_slots_floor ON parking_slots(floor);
CREATE INDEX IF NOT EXISTS idx_parking_slots_zone ON parking_slots(zone);
CREATE INDEX IF NOT EXISTS idx_parking_slots_status ON parking_slots(status);
CREATE INDEX IF NOT EXISTS idx_parking_slots_slot_number ON parking_slots(slot_number);
`;

/**
 * ============================================
 * 2. API ENDPOINTS
 * ============================================
 */

export const apiEndpoints = {
  // Base URL: http://localhost:5000/api/parking

  endpoints: [
    {
      id: 1,
      method: "GET",
      path: "/api/parking",
      description: "Get all parking slots",
      queryParams: {
        floor: "integer (optional)",
        zone: "string (optional)",
        status: "string (optional) - available, occupied, reserved, maintenance",
      },
      example: "GET /api/parking?floor=1&zone=A&status=available",
      response: {
        success: true,
        count: 10,
        data: [
          {
            id: 1,
            slot_number: "A-1-01",
            floor: 1,
            zone: "A",
            status: "available",
            sensor_id: null,
            vehicle_number: null,
            created_at: "2024-01-15T10:30:00Z",
            updated_at: "2024-01-15T10:30:00Z",
          },
        ],
      },
    },

    {
      id: 2,
      method: "GET",
      path: "/api/parking/:id",
      description: "Get a specific parking slot by ID",
      pathParams: {
        id: "integer (required)",
      },
      example: "GET /api/parking/1",
      response: {
        success: true,
        data: {
          id: 1,
          slot_number: "A-1-01",
          floor: 1,
          zone: "A",
          status: "available",
          sensor_id: null,
          vehicle_number: null,
          created_at: "2024-01-15T10:30:00Z",
          updated_at: "2024-01-15T10:30:00Z",
        },
      },
    },

    {
      id: 3,
      method: "POST",
      path: "/api/parking",
      description: "Create a new parking slot",
      requestBody: {
        slot_number: "string (required, unique)",
        floor: "integer (required, >= 0)",
        zone: "string (required)",
        status: "string (required) - available, occupied, reserved, maintenance",
        sensor_id: "integer (optional)",
        vehicle_number: "string (optional, max 20 characters)",
      },
      example: {
        slot_number: "A-1-01",
        floor: 1,
        zone: "A",
        status: "available",
        sensor_id: null,
        vehicle_number: null,
      },
      response: {
        success: true,
        message: "Parking slot created successfully",
        data: {
          id: 1,
          slot_number: "A-1-01",
          floor: 1,
          zone: "A",
          status: "available",
          sensor_id: null,
          vehicle_number: null,
          created_at: "2024-01-15T10:30:00Z",
          updated_at: "2024-01-15T10:30:00Z",
        },
      },
    },

    {
      id: 4,
      method: "PUT",
      path: "/api/parking/:id",
      description: "Update a parking slot",
      pathParams: {
        id: "integer (required)",
      },
      requestBody: {
        slot_number: "string (required, unique)",
        floor: "integer (required, >= 0)",
        zone: "string (required)",
        status: "string (required) - available, occupied, reserved, maintenance",
        sensor_id: "integer (optional)",
        vehicle_number: "string (optional, max 20 characters)",
      },
      example: {
        slot_number: "A-1-01",
        floor: 1,
        zone: "A",
        status: "occupied",
        sensor_id: 1,
        vehicle_number: "ABC-123",
      },
      response: {
        success: true,
        message: "Parking slot updated successfully",
        data: {
          id: 1,
          slot_number: "A-1-01",
          floor: 1,
          zone: "A",
          status: "occupied",
          sensor_id: 1,
          vehicle_number: "ABC-123",
          created_at: "2024-01-15T10:30:00Z",
          updated_at: "2024-01-15T11:45:00Z",
        },
      },
    },

    {
      id: 5,
      method: "DELETE",
      path: "/api/parking/:id",
      description: "Delete a parking slot",
      pathParams: {
        id: "integer (required)",
      },
      example: "DELETE /api/parking/1",
      response: {
        success: true,
        message: "Parking slot deleted successfully",
        data: { id: 1 },
      },
    },

    {
      id: 6,
      method: "GET",
      path: "/api/parking/statistics",
      description: "Get parking slot statistics",
      example: "GET /api/parking/statistics",
      response: {
        success: true,
        data: {
          total_slots: 100,
          available: 45,
          occupied: 40,
          reserved: 10,
          maintenance: 5,
        },
      },
    },

    {
      id: 7,
      method: "GET",
      path: "/api/parking/available/:zone",
      description: "Get available slots by zone",
      pathParams: {
        zone: "string (required) - Zone identifier",
      },
      example: "GET /api/parking/available/A",
      response: {
        success: true,
        count: 15,
        data: [
          {
            id: 1,
            slot_number: "A-1-01",
            floor: 1,
            zone: "A",
            status: "available",
            sensor_id: null,
            vehicle_number: null,
            created_at: "2024-01-15T10:30:00Z",
            updated_at: "2024-01-15T10:30:00Z",
          },
        ],
      },
    },
  ],
};

/**
 * ============================================
 * 3. ERROR RESPONSES
 * ============================================
 */

export const errorResponses = {
  badRequest: {
    statusCode: 400,
    example: {
      success: false,
      message: "Validation error",
      errors: ["Floor is required", "Status must be one of: available, occupied, reserved, maintenance"],
    },
  },

  conflict: {
    statusCode: 409,
    example: {
      success: false,
      message: "Slot number 'A-1-01' already exists. Please use a unique slot number.",
    },
  },

  notFound: {
    statusCode: 404,
    example: {
      success: false,
      message: "Parking slot with ID 999 not found",
    },
  },

  serverError: {
    statusCode: 500,
    example: {
      success: false,
      message: "Error creating parking slot",
      error: "Database connection failed",
    },
  },
};

/**
 * ============================================
 * 4. VALIDATION RULES
 * ============================================
 */

export const validationRules = {
  slot_number: {
    required: true,
    type: "string",
    constraints: "Must be unique across the database",
  },

  floor: {
    required: true,
    type: "integer",
    constraints: "Must be >= 0",
  },

  zone: {
    required: true,
    type: "string",
    constraints: "Identifies the parking zone (e.g., A, B, C)",
  },

  status: {
    required: true,
    type: "string",
    validValues: ["available", "occupied", "reserved", "maintenance"],
  },

  sensor_id: {
    required: false,
    type: "integer",
    constraints: "Optional - Links to a sensor",
  },

  vehicle_number: {
    required: false,
    type: "string",
    constraints: "Optional, max 20 characters - License plate of parked vehicle",
  },
};

/**
 * ============================================
 * 5. FILE STRUCTURE
 * ============================================
 */

export const fileStructure = {
  description: "New and modified files for Parking Slot Management module",
  files: [
    {
      path: "backend/src/utils/validation.js",
      type: "NEW",
      description:
        "Validation utility functions for parking slot input validation",
      functions: [
        "validateSlotNumber()",
        "validateFloor()",
        "validateZone()",
        "validateStatus()",
        "validateSensorId()",
        "validateVehicleNumber()",
        "validateId()",
        "validateSlotInput()",
      ],
    },

    {
      path: "backend/src/services/slotService.js",
      type: "NEW",
      description: "Business logic layer for parking slot operations",
      functions: [
        "checkSlotNumberExists()",
        "getAllSlotsWithFilters()",
        "getSlotStatistics()",
        "getAvailableSlotsByZone()",
      ],
    },

    {
      path: "backend/src/models/parkingModel.js",
      type: "MODIFIED",
      description: "Database operations for parking slots",
      functions: [
        "getAllSlots()",
        "getSlotById()",
        "createSlot()",
        "updateSlot()",
        "deleteSlot()",
      ],
      changes: [
        "Added support for new fields: floor, vehicle_number, sensor_id",
        "Enhanced error handling with meaningful messages",
        "Added duplicate key error handling",
      ],
    },

    {
      path: "backend/src/controllers/parkingController.js",
      type: "MODIFIED",
      description: "Request/response handlers for parking slot APIs",
      functions: [
        "getParkingSlots()",
        "getParkingSlot()",
        "addParkingSlot()",
        "editParkingSlot()",
        "removeParkingSlot()",
        "getStatistics()",
        "getAvailableSlots()",
      ],
      changes: [
        "Added comprehensive input validation",
        "Added query parameter filtering support",
        "Improved error responses with meaningful messages",
        "Added proper HTTP status codes (201, 400, 404, 409, 500)",
      ],
    },

    {
      path: "backend/src/routes/parkingRoutes.js",
      type: "MODIFIED",
      description: "Route definitions for parking slot APIs",
      routes: [
        "GET /statistics - Get parking statistics",
        "GET /available/:zone - Get available slots by zone",
        "GET / - Get all slots",
        "GET /:id - Get slot by ID",
        "POST / - Create new slot",
        "PUT /:id - Update slot",
        "DELETE /:id - Delete slot",
      ],
    },
  ],
};

export const summary = `
✅ PARKING SLOT MANAGEMENT MODULE - COMPLETE

Total Files:
- NEW: 2 files (validation.js, slotService.js)
- MODIFIED: 3 files (parkingModel.js, parkingController.js, parkingRoutes.js)

Features:
✓ 7 RESTful API endpoints
✓ Comprehensive input validation
✓ Error handling with proper HTTP status codes
✓ Query parameter filtering
✓ Duplicate slot number detection
✓ Parking statistics endpoint
✓ Available slots by zone endpoint
✓ Async/await with try-catch error handling
✓ Parameterized SQL queries for security
✓ Follow MVC architecture

Database:
✓ PostgreSQL table with proper schema
✓ Unique constraints on slot_number
✓ Indexed fields for better performance
✓ Timestamps for created_at and updated_at

API Base URL: http://localhost:5000/api/parking
`;
