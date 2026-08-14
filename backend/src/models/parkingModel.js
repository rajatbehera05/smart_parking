import pool from "../config/database.js";

/**
 * Parking Model - Database operations for parking slots
 */

/**
 * Get all parking slots
 */
export const getAllSlots = async () => {
  try {
    const result = await pool.query(
      "SELECT * FROM parking_slots ORDER BY floor ASC, zone ASC, slot_number ASC"
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

/**
 * Get a parking slot by ID
 */
export const getSlotById = async (id) => {
  try {
    const result = await pool.query(
      "SELECT * FROM parking_slots WHERE id = $1",
      [id]
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};

/**
 * Create a new parking slot
 */
export const createSlot = async ({
  slot_number,
  floor,
  zone,
  status,
  sensor_id,
  vehicle_number,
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
    if (error.code === "23505") {
      // Unique constraint violation
      throw new Error("Slot number already exists");
    }
    throw new Error(`Database error: ${error.message}`);
  }
};

/**
 * Update a parking slot
 */
export const updateSlot = async (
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
           updated_at = NOW()
       WHERE id = $7
       RETURNING *`,
      [slot_number, floor, zone, status, sensor_id || null, vehicle_number || null, id]
    );

    return result.rows[0] || null;
  } catch (error) {
    if (error.code === "23505") {
      // Unique constraint violation
      throw new Error("Slot number already exists");
    }
    throw new Error(`Database error: ${error.message}`);
  }
};

/**
 * Delete a parking slot
 */
export const deleteSlot = async (id) => {
  try {
    const result = await pool.query(
      "DELETE FROM parking_slots WHERE id = $1 RETURNING id",
      [id]
    );

    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error: ${error.message}`);
  }
};