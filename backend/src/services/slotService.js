import pool from "../config/database.js";

/**
 * Slot Service - Contains business logic for parking slot operations
 */

/**
 * Check if a slot number already exists
 */
export const checkSlotNumberExists = async (slotNumber, excludeId = null) => {
  try {
    let query = "SELECT id FROM parking_slots WHERE slot_number = $1";
    const params = [slotNumber];

    if (excludeId) {
      query += " AND id != $2";
      params.push(excludeId);
    }

    const result = await pool.query(query, params);
    return result.rows.length > 0;
  } catch (error) {
    throw new Error(`Error checking slot number: ${error.message}`);
  }
};

/**
 * Get all slots with optional filtering
 */
export const getAllSlotsWithFilters = async (filters = {}) => {
  try {
    let query = "SELECT * FROM parking_slots WHERE 1=1";
    const params = [];
    let paramCount = 1;

    if (filters.floor !== undefined) {
      query += ` AND floor = $${paramCount}`;
      params.push(filters.floor);
      paramCount++;
    }

    if (filters.zone) {
      query += ` AND zone = $${paramCount}`;
      params.push(filters.zone);
      paramCount++;
    }

    if (filters.status) {
      query += ` AND status = $${paramCount}`;
      params.push(filters.status);
      paramCount++;
    }

    query += " ORDER BY floor ASC, zone ASC, slot_number ASC";

    const result = await pool.query(query, params);
    return result.rows;
  } catch (error) {
    throw new Error(`Error fetching slots: ${error.message}`);
  }
};

/**
 * Get slot statistics
 */
export const getSlotStatistics = async () => {
  try {
    const query = `
      SELECT 
        COUNT(*) as total_slots,
        SUM(CASE WHEN status = 'available' THEN 1 ELSE 0 END) as available,
        SUM(CASE WHEN status = 'occupied' THEN 1 ELSE 0 END) as occupied,
        SUM(CASE WHEN status = 'reserved' THEN 1 ELSE 0 END) as reserved,
        SUM(CASE WHEN status = 'maintenance' THEN 1 ELSE 0 END) as maintenance
      FROM parking_slots
    `;

    const result = await pool.query(query);
    return result.rows[0];
  } catch (error) {
    throw new Error(`Error fetching statistics: ${error.message}`);
  }
};

/**
 * Get available slots by zone
 */
export const getAvailableSlotsByZone = async (zone) => {
  try {
    const query = `
      SELECT * FROM parking_slots 
      WHERE zone = $1 AND status = 'available'
      ORDER BY floor ASC, slot_number ASC
    `;

    const result = await pool.query(query, [zone]);
    return result.rows;
  } catch (error) {
    throw new Error(`Error fetching available slots: ${error.message}`);
  }
};
