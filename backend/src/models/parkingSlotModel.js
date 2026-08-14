import pool from "../config/database.js";

/**
 * Parking Slot Model - Performs SQL queries for parking slot operations
 */

/**
 * Get all slots with pagination, search, filtering, and sorting
 */
export const getAllSlotsModel = async ({
  page = 1,
  limit = 10,
  search = "",
  status = "",
  floor = "",
  zone = ""
}) => {
  try {
    let query = "SELECT * FROM parking_slots WHERE 1=1";
    let countQuery = "SELECT COUNT(*) FROM parking_slots WHERE 1=1";
    const params = [];
    let paramCount = 1;

    // Search by slot_number (partial match, case-insensitive)
    if (search) {
      query += ` AND slot_number ILIKE $${paramCount}`;
      countQuery += ` AND slot_number ILIKE $${paramCount}`;
      params.push(`%${search}%`);
      paramCount++;
    }

    // Filter by status
    if (status) {
      query += ` AND status = $${paramCount}`;
      countQuery += ` AND status = $${paramCount}`;
      params.push(status.toLowerCase());
      paramCount++;
    }

    // Filter by floor
    if (floor !== undefined && floor !== "") {
      query += ` AND floor = $${paramCount}`;
      countQuery += ` AND floor = $${paramCount}`;
      params.push(parseInt(floor, 10));
      paramCount++;
    }

    // Filter by zone
    if (zone) {
      query += ` AND zone = $${paramCount}`;
      countQuery += ` AND zone = $${paramCount}`;
      params.push(zone);
      paramCount++;
    }

    // Sort by slot_number
    query += " ORDER BY slot_number ASC";

    // Pagination
    const offset = (page - 1) * limit;
    query += ` LIMIT $${paramCount} OFFSET $${paramCount + 1}`;
    params.push(parseInt(limit, 10), parseInt(offset, 10));

    // Execute queries
    const result = await pool.query(query, params);
    
    // For count query, we only need the filtering params, not the pagination limit/offset params
    const countParams = params.slice(0, paramCount - 1);
    const countResult = await pool.query(countQuery, countParams);
    
    const totalItems = parseInt(countResult.rows[0].count, 10);
    const totalPages = Math.ceil(totalItems / limit);

    return {
      slots: result.rows,
      pagination: {
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        totalItems,
        totalPages
      }
    };
  } catch (error) {
    throw new Error(`Database error (getAllSlotsModel): ${error.message}`);
  }
};

/**
 * Get slot by ID
 */
export const getSlotByIdModel = async (id) => {
  try {
    const result = await pool.query(
      "SELECT * FROM parking_slots WHERE id = $1",
      [id]
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error (getSlotByIdModel): ${error.message}`);
  }
};

/**
 * Get slot by slot_number
 */
export const getSlotByNumberModel = async (slotNumber, excludeId = null) => {
  try {
    let query = "SELECT * FROM parking_slots WHERE slot_number = $1";
    const params = [slotNumber];

    if (excludeId) {
      query += " AND id != $2";
      params.push(excludeId);
    }

    const result = await pool.query(query, params);
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error (getSlotByNumberModel): ${error.message}`);
  }
};

/**
 * Check if sensor_id is already assigned to a slot
 */
export const getSlotBySensorIdModel = async (sensorId, excludeId = null) => {
  try {
    let query = "SELECT * FROM parking_slots WHERE sensor_id = $1";
    const params = [sensorId];

    if (excludeId) {
      query += " AND id != $2";
      params.push(excludeId);
    }

    const result = await pool.query(query, params);
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error (getSlotBySensorIdModel): ${error.message}`);
  }
};

/**
 * Create a new parking slot
 */
export const createSlotModel = async ({
  slot_number,
  floor,
  zone,
  status,
  sensor_id,
  vehicle_number
}) => {
  try {
    const result = await pool.query(
      `INSERT INTO parking_slots (slot_number, floor, zone, status, sensor_id, vehicle_number)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [slot_number, floor, zone, status, sensor_id || null, vehicle_number || null]
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Database error (createSlotModel): ${error.message}`);
  }
};

/**
 * Update an existing parking slot
 */
export const updateSlotModel = async (
  id,
  { slot_number, floor, zone, status, sensor_id, vehicle_number }
) => {
  try {
    const result = await pool.query(
      `UPDATE parking_slots
       SET slot_number = $1,
           floor = $2,
           zone = $3,
           status = $4,
           sensor_id = $5,
           vehicle_number = $6,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $7
       RETURNING *`,
      [slot_number, floor, zone, status, sensor_id || null, vehicle_number || null, id]
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error (updateSlotModel): ${error.message}`);
  }
};

/**
 * Delete a parking slot by ID
 */
export const deleteSlotModel = async (id) => {
  try {
    const result = await pool.query(
      "DELETE FROM parking_slots WHERE id = $1 RETURNING id",
      [id]
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error (deleteSlotModel): ${error.message}`);
  }
};

/**
 * Get slots filtering by Status
 */
export const getSlotsByStatusModel = async (status) => {
  try {
    const result = await pool.query(
      "SELECT * FROM parking_slots WHERE status = $1 ORDER BY slot_number ASC",
      [status.toLowerCase()]
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Database error (getSlotsByStatusModel): ${error.message}`);
  }
};

/**
 * Get slots filtering by Floor
 */
export const getSlotsByFloorModel = async (floor) => {
  try {
    const result = await pool.query(
      "SELECT * FROM parking_slots WHERE floor = $1 ORDER BY slot_number ASC",
      [parseInt(floor, 10)]
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Database error (getSlotsByFloorModel): ${error.message}`);
  }
};

/**
 * Get slots filtering by Zone
 */
export const getSlotsByZoneModel = async (zone) => {
  try {
    const result = await pool.query(
      "SELECT * FROM parking_slots WHERE zone = $1 ORDER BY slot_number ASC",
      [zone]
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Database error (getSlotsByZoneModel): ${error.message}`);
  }
};
