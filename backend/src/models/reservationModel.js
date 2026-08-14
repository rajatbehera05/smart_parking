import pool from "../config/database.js";

/**
 * Reservation Model - Handles database operations for reservations
 */

/**
 * Create a new reservation
 */
export const createReservationModel = async ({
  user_id,
  vehicle_id,
  slot_id,
  reservation_date,
  start_time,
  end_time,
  status = "pending",
}) => {
  const query = `
    INSERT INTO reservations (user_id, vehicle_id, slot_id, reservation_date, start_time, end_time, status)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING *
  `;
  const values = [user_id, vehicle_id, slot_id, reservation_date, start_time, end_time, status];
  const result = await pool.query(query, values);
  return result.rows[0];
};

/**
 * Find reservation by ID
 */
export const findReservationByIdModel = async (id) => {
  const query = `
    SELECT r.*, 
           u.name as user_name, u.email as user_email,
           v.vehicle_number, v.vehicle_type,
           s.slot_number, s.floor, s.zone
    FROM reservations r
    JOIN users u ON r.user_id = u.id
    LEFT JOIN vehicles v ON r.vehicle_id = v.id
    JOIN parking_slots s ON r.slot_id = s.id
    WHERE r.id = $1
  `;
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

/**
 * Get all reservations with pagination and status filter
 */
export const getReservationsModel = async ({ page = 1, limit = 10, status = "" }) => {
  let query = `
    SELECT r.*, 
           u.name as user_name, u.email as user_email,
           v.vehicle_number, v.vehicle_type,
           s.slot_number, s.floor, s.zone
    FROM reservations r
    JOIN users u ON r.user_id = u.id
    LEFT JOIN vehicles v ON r.vehicle_id = v.id
    JOIN parking_slots s ON r.slot_id = s.id
    WHERE 1=1
  `;
  let countQuery = `SELECT COUNT(*) FROM reservations WHERE 1=1`;
  const params = [];
  const countParams = [];
  let paramCount = 1;

  if (status) {
    query += ` AND r.status = $${paramCount}`;
    countQuery += ` AND status = $${paramCount}`;
    params.push(status);
    countParams.push(status);
    paramCount++;
  }

  // Sort by reservation creation descending
  query += ` ORDER BY r.created_at DESC`;

  // Pagination
  const offset = (page - 1) * limit;
  query += ` LIMIT $${paramCount} OFFSET $${paramCount + 1}`;
  params.push(limit, offset);

  const result = await pool.query(query, params);
  const countResult = await pool.query(countQuery, countParams);

  const totalItems = parseInt(countResult.rows[0].count, 10);
  const totalPages = Math.ceil(totalItems / limit);

  return {
    reservations: result.rows,
    pagination: {
      totalItems,
      totalPages,
      currentPage: parseInt(page, 10),
      limit: parseInt(limit, 10),
    },
  };
};

/**
 * Get reservations for a specific user
 */
export const getReservationsByUserIdModel = async (userId) => {
  const query = `
    SELECT r.*, 
           v.vehicle_number, v.vehicle_type,
           s.slot_number, s.floor, s.zone
    FROM reservations r
    LEFT JOIN vehicles v ON r.vehicle_id = v.id
    JOIN parking_slots s ON r.slot_id = s.id
    WHERE r.user_id = $1
    ORDER BY r.created_at DESC
  `;
  const result = await pool.query(query, [userId]);
  return result.rows;
};

/**
 * Check if a slot has overlapping reservations for a given time range
 */
export const checkOverlappingReservationsModel = async (
  slot_id,
  start_time,
  end_time,
  excludeReservationId = null
) => {
  let query = `
    SELECT * FROM reservations
    WHERE slot_id = $1
      AND status IN ('pending', 'confirmed')
      AND (
        (start_time <= $2 AND end_time > $2) OR
        (start_time < $3 AND end_time >= $3) OR
        (start_time >= $2 AND end_time <= $3)
      )
  `;
  const params = [slot_id, start_time, end_time];

  if (excludeReservationId) {
    query += ` AND id != $4`;
    params.push(excludeReservationId);
  }

  const result = await pool.query(query, params);
  return result.rows.length > 0;
};

/**
 * Update reservation status
 */
export const updateReservationStatusModel = async (id, status) => {
  const query = `
    UPDATE reservations
    SET status = $1, updated_at = CURRENT_TIMESTAMP
    WHERE id = $2
    RETURNING *
  `;
  const result = await pool.query(query, [status, id]);
  return result.rows[0];
};
