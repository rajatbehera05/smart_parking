import pool from "../config/database.js";

/**
 * Vehicle Model - Handles database operations for vehicles
 */

/**
 * Get all vehicles with pagination, search (by vehicle_number or owner_name), and type filtering
 */
export const getAllVehiclesModel = async ({
  page = 1,
  limit = 10,
  search = "",
  type = ""
}) => {
  try {
    let query = "SELECT * FROM vehicles WHERE 1=1";
    let countQuery = "SELECT COUNT(*) FROM vehicles WHERE 1=1";
    const params = [];
    let paramCount = 1;

    // Search by vehicle_number or owner_name
    if (search) {
      query += ` AND (vehicle_number ILIKE $${paramCount} OR owner_name ILIKE $${paramCount})`;
      countQuery += ` AND (vehicle_number ILIKE $${paramCount} OR owner_name ILIKE $${paramCount})`;
      params.push(`%${search}%`);
      paramCount++;
    }

    // Filter by type
    if (type) {
      query += ` AND vehicle_type = $${paramCount}`;
      countQuery += ` AND vehicle_type = $${paramCount}`;
      // Capitalize type correctly
      const formattedType = type.charAt(0).toUpperCase() + type.slice(1).toLowerCase();
      params.push(formattedType);
      paramCount++;
    }

    // Sort by vehicle_number
    query += " ORDER BY vehicle_number ASC";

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
      vehicles: result.rows,
      pagination: {
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        totalItems,
        totalPages
      }
    };
  } catch (error) {
    throw new Error(`Database error (getAllVehiclesModel): ${error.message}`);
  }
};

/**
 * Get vehicle by database ID
 */
export const getVehicleByIdModel = async (id) => {
  try {
    const result = await pool.query("SELECT * FROM vehicles WHERE id = $1", [id]);
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error (getVehicleByIdModel): ${error.message}`);
  }
};

/**
 * Get vehicle by vehicle_number
 */
export const getVehicleByNumberModel = async (vehicleNumber, excludeId = null) => {
  try {
    let query = "SELECT * FROM vehicles WHERE vehicle_number = $1";
    const params = [vehicleNumber];

    if (excludeId) {
      query += " AND id != $2";
      params.push(excludeId);
    }

    const result = await pool.query(query, params);
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error (getVehicleByNumberModel): ${error.message}`);
  }
};

/**
 * Get vehicle by rfid_tag
 */
export const getVehicleByRfidModel = async (rfidTag, excludeId = null) => {
  try {
    if (!rfidTag) return null;
    let query = "SELECT * FROM vehicles WHERE rfid_tag = $1";
    const params = [rfidTag];

    if (excludeId) {
      query += " AND id != $2";
      params.push(excludeId);
    }

    const result = await pool.query(query, params);
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error (getVehicleByRfidModel): ${error.message}`);
  }
};

/**
 * Create a new vehicle record
 */
export const createVehicleModel = async ({
  vehicle_number,
  owner_name,
  owner_phone,
  vehicle_type,
  vehicle_brand,
  vehicle_model,
  vehicle_color,
  rfid_tag
}) => {
  try {
    const result = await pool.query(
      `INSERT INTO vehicles (
        vehicle_number, owner_name, owner_phone, vehicle_type, 
        vehicle_brand, vehicle_model, vehicle_color, rfid_tag
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *`,
      [
        vehicle_number,
        owner_name,
        owner_phone || null,
        vehicle_type,
        vehicle_brand || null,
        vehicle_model || null,
        vehicle_color || null,
        rfid_tag || null
      ]
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Database error (createVehicleModel): ${error.message}`);
  }
};

/**
 * Update an existing vehicle record
 */
export const updateVehicleModel = async (
  id,
  {
    vehicle_number,
    owner_name,
    owner_phone,
    vehicle_type,
    vehicle_brand,
    vehicle_model,
    vehicle_color,
    rfid_tag
  }
) => {
  try {
    const result = await pool.query(
      `UPDATE vehicles
       SET vehicle_number = $1,
           owner_name = $2,
           owner_phone = $3,
           vehicle_type = $4,
           vehicle_brand = $5,
           vehicle_model = $6,
           vehicle_color = $7,
           rfid_tag = $8,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $9
       RETURNING *`,
      [
        vehicle_number,
        owner_name,
        owner_phone || null,
        vehicle_type,
        vehicle_brand || null,
        vehicle_model || null,
        vehicle_color || null,
        rfid_tag || null,
        id
      ]
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error (updateVehicleModel): ${error.message}`);
  }
};

/**
 * Delete a vehicle record
 */
export const deleteVehicleModel = async (id) => {
  try {
    const result = await pool.query(
      "DELETE FROM vehicles WHERE id = $1 RETURNING id",
      [id]
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error (deleteVehicleModel): ${error.message}`);
  }
};

/**
 * Get all vehicles matching type
 */
export const getVehiclesByTypeModel = async (type) => {
  try {
    // Capitalize type correctly
    const formattedType = type.charAt(0).toUpperCase() + type.slice(1).toLowerCase();
    const result = await pool.query(
      "SELECT * FROM vehicles WHERE vehicle_type = $1 ORDER BY vehicle_number ASC",
      [formattedType]
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Database error (getVehiclesByTypeModel): ${error.message}`);
  }
};
