import pool from "../config/database.js";

/**
 * Parking Session Model - Handles database operations for parking sessions
 */

/**
 * Get all parking sessions with pagination and filters
 */
export const getAllSessionsModel = async ({
  page = 1,
  limit = 10,
  status = "",
  vehicle_id = "",
  slot_id = ""
}) => {
  try {
    let query = `
      SELECT ps.*, 
             v.vehicle_number, v.owner_name,
             slot.slot_number, slot.floor, slot.zone
      FROM parking_sessions ps
      JOIN vehicles v ON ps.vehicle_id = v.id
      JOIN parking_slots slot ON ps.slot_id = slot.id
      WHERE 1=1
    `;
    let countQuery = `
      SELECT COUNT(*) 
      FROM parking_sessions ps
      WHERE 1=1
    `;
    const params = [];
    let paramCount = 1;

    // Filter by status (case-insensitive)
    if (status) {
      query += ` AND ps.status = $${paramCount}`;
      countQuery += ` AND ps.status = $${paramCount}`;
      params.push(status.toLowerCase());
      paramCount++;
    }

    // Filter by vehicle_id
    if (vehicle_id) {
      query += ` AND ps.vehicle_id = $${paramCount}`;
      countQuery += ` AND ps.vehicle_id = $${paramCount}`;
      params.push(parseInt(vehicle_id, 10));
      paramCount++;
    }

    // Filter by slot_id
    if (slot_id) {
      query += ` AND ps.slot_id = $${paramCount}`;
      countQuery += ` AND ps.slot_id = $${paramCount}`;
      params.push(parseInt(slot_id, 10));
      paramCount++;
    }

    // Sort by start_time descending (newest first)
    query += " ORDER BY ps.start_time DESC";

    // Pagination
    const offset = (page - 1) * limit;
    query += ` LIMIT $${paramCount} OFFSET $${paramCount + 1}`;
    params.push(parseInt(limit, 10), parseInt(offset, 10));

    // Execute queries
    const result = await pool.query(query, params);
    
    // For count query, get only filters (exclude page and limit)
    const countParams = params.slice(0, paramCount - 1);
    const countResult = await pool.query(countQuery, countParams);
    
    const totalItems = parseInt(countResult.rows[0].count, 10);
    const totalPages = Math.ceil(totalItems / limit);

    return {
      sessions: result.rows,
      pagination: {
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        totalItems,
        totalPages
      }
    };
  } catch (error) {
    throw new Error(`Database error (getAllSessionsModel): ${error.message}`);
  }
};

/**
 * Get parking session by ID
 */
export const getSessionByIdModel = async (id) => {
  try {
    const query = `
      SELECT ps.*, 
             v.vehicle_number, v.owner_name,
             slot.slot_number, slot.floor, slot.zone
      FROM parking_sessions ps
      JOIN vehicles v ON ps.vehicle_id = v.id
      JOIN parking_slots slot ON ps.slot_id = slot.id
      WHERE ps.id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error (getSessionByIdModel): ${error.message}`);
  }
};

/**
 * Start a new parking session
 */
export const startSessionModel = async ({ vehicle_id, slot_id, user_id = null }) => {
  try {
    const result = await pool.query(
      `INSERT INTO parking_sessions (
        vehicle_id, slot_id, user_id, start_time, status, amount, payment_status
      )
      VALUES ($1, $2, $3, CURRENT_TIMESTAMP, 'active', 0.00, 'pending')
      RETURNING *`,
      [vehicle_id, slot_id, user_id]
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Database error (startSessionModel): ${error.message}`);
  }
};

/**
 * End a parking session
 */
export const endSessionModel = async (id, { end_time, duration, amount }) => {
  try {
    const result = await pool.query(
      `UPDATE parking_sessions
       SET end_time = $1,
           duration = $2,
           amount = $3,
           status = 'completed',
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $4
       RETURNING *`,
      [end_time, duration, amount, id]
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error (endSessionModel): ${error.message}`);
  }
};

/**
 * Delete a parking session
 */
export const deleteSessionModel = async (id) => {
  try {
    const result = await pool.query(
      "DELETE FROM parking_sessions WHERE id = $1 RETURNING id",
      [id]
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error (deleteSessionModel): ${error.message}`);
  }
};

/**
 * Check if a vehicle has any active session
 */
export const getActiveSessionByVehicleIdModel = async (vehicleId) => {
  try {
    const result = await pool.query(
      "SELECT * FROM parking_sessions WHERE vehicle_id = $1 AND status = 'active'",
      [vehicleId]
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error (getActiveSessionByVehicleIdModel): ${error.message}`);
  }
};
