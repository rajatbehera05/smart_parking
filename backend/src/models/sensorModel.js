import pool from "../config/database.js";

/**
 * Sensor Model - Handles database operations for sensors
 */

/**
 * Get all sensors with optional status/occupancy filters
 */
export const getAllSensorsModel = async ({ status, occupancy_status }) => {
  try {
    let query = "SELECT * FROM sensors WHERE 1=1";
    const params = [];
    let paramCount = 1;

    if (status) {
      query += ` AND status = $${paramCount}`;
      params.push(status.toLowerCase());
      paramCount++;
    }

    if (occupancy_status) {
      query += ` AND occupancy_status = $${paramCount}`;
      params.push(occupancy_status.toLowerCase());
      paramCount++;
    }

    query += " ORDER BY sensor_id ASC";

    const result = await pool.query(query, params);
    return result.rows;
  } catch (error) {
    throw new Error(`Database error (getAllSensorsModel): ${error.message}`);
  }
};

/**
 * Get sensor by database primary key ID
 */
export const getSensorByIdModel = async (id) => {
  try {
    const result = await pool.query("SELECT * FROM sensors WHERE id = $1", [id]);
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error (getSensorByIdModel): ${error.message}`);
  }
};

/**
 * Get sensor by unique sensor_id string
 */
export const getSensorBySensorIdModel = async (sensorId, excludeId = null) => {
  try {
    let query = "SELECT * FROM sensors WHERE sensor_id = $1";
    const params = [sensorId];

    if (excludeId) {
      query += " AND id != $2";
      params.push(excludeId);
    }

    const result = await pool.query(query, params);
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error (getSensorBySensorIdModel): ${error.message}`);
  }
};

/**
 * Get sensor by slot_id
 */
export const getSensorBySlotIdModel = async (slotId, excludeId = null) => {
  try {
    let query = "SELECT * FROM sensors WHERE slot_id = $1";
    const params = [slotId];

    if (excludeId) {
      query += " AND id != $2";
      params.push(excludeId);
    }

    const result = await pool.query(query, params);
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error (getSensorBySlotIdModel): ${error.message}`);
  }
};

/**
 * Create a new sensor
 */
export const createSensorModel = async ({
  sensor_id,
  slot_id,
  sensor_type,
  status = "offline",
  occupancy_status = "available",
  battery_level = null,
  signal_strength = null
}) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // Insert new sensor
    const result = await client.query(
      `INSERT INTO sensors (
        sensor_id, slot_id, sensor_type, status, occupancy_status, 
        battery_level, signal_strength, installation_date, last_heartbeat
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, CURRENT_TIMESTAMP, NULL)
      RETURNING *`,
      [
        sensor_id,
        slot_id || null,
        sensor_type,
        status.toLowerCase(),
        occupancy_status.toLowerCase(),
        battery_level,
        signal_strength
      ]
    );

    const newSensor = result.rows[0];

    // If slot_id is provided, associate this sensor with the parking slot
    if (slot_id) {
      // 1. Clear any prior associations with this sensor in parking_slots
      await client.query(
        "UPDATE parking_slots SET sensor_id = NULL WHERE sensor_id = $1",
        [newSensor.id]
      );
      
      // 2. Associate this sensor with the new parking slot
      // Also sync occupancy status if slot status is not under maintenance
      const slotStatus = occupancy_status.toLowerCase() === "occupied" ? "occupied" : "available";
      await client.query(
        `UPDATE parking_slots 
         SET sensor_id = $1, 
             status = CASE WHEN status = 'maintenance' THEN 'maintenance' ELSE $2 END
         WHERE id = $3`,
        [newSensor.id, slotStatus, slot_id]
      );
    }

    await client.query("COMMIT");
    return newSensor;
  } catch (error) {
    await client.query("ROLLBACK");
    throw new Error(`Database error (createSensorModel): ${error.message}`);
  } finally {
    client.release();
  }
};

/**
 * Update an existing sensor
 */
export const updateSensorModel = async (
  id,
  {
    sensor_id,
    slot_id,
    sensor_type,
    status,
    occupancy_status,
    battery_level,
    signal_strength
  }
) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const result = await client.query(
      `UPDATE sensors
       SET sensor_id = $1,
           slot_id = $2,
           sensor_type = $3,
           status = $4,
           occupancy_status = $5,
           battery_level = $6,
           signal_strength = $7,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $8
       RETURNING *`,
      [
        sensor_id,
        slot_id || null,
        sensor_type,
        status.toLowerCase(),
        occupancy_status.toLowerCase(),
        battery_level,
        signal_strength,
        id
      ]
    );

    const updatedSensor = result.rows[0];

    if (updatedSensor) {
      // 1. Clear any parking_slots currently pointing to this sensor ID
      await client.query(
        "UPDATE parking_slots SET sensor_id = NULL WHERE sensor_id = $1",
        [id]
      );

      // 2. Clear any other sensors pointing to the new slot_id to enforce 1-to-1 relationship
      if (slot_id) {
        await client.query(
          "UPDATE sensors SET slot_id = NULL WHERE slot_id = $1 AND id != $2",
          [slot_id, id]
        );

        // 3. Associate slot with the sensor and sync occupancy status
        const slotStatus = occupancy_status.toLowerCase() === "occupied" ? "occupied" : "available";
        await client.query(
          `UPDATE parking_slots 
           SET sensor_id = $1, 
               status = CASE WHEN status = 'maintenance' THEN 'maintenance' ELSE $2 END
           WHERE id = $3`,
          [id, slotStatus, slot_id]
        );
      }
    }

    await client.query("COMMIT");
    return updatedSensor;
  } catch (error) {
    await client.query("ROLLBACK");
    throw new Error(`Database error (updateSensorModel): ${error.message}`);
  } finally {
    client.release();
  }
};

/**
 * Delete a sensor
 */
export const deleteSensorModel = async (id) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // Remove foreign keys from parking_slots pointing to this sensor
    await client.query(
      "UPDATE parking_slots SET sensor_id = NULL WHERE sensor_id = $1",
      [id]
    );

    const result = await client.query(
      "DELETE FROM sensors WHERE id = $1 RETURNING id",
      [id]
    );

    await client.query("COMMIT");
    return result.rows[0] || null;
  } catch (error) {
    await client.query("ROLLBACK");
    throw new Error(`Database error (deleteSensorModel): ${error.message}`);
  } finally {
    client.release();
  }
};

/**
 * Patch sensor status
 */
export const patchSensorStatusModel = async (id, status) => {
  try {
    const result = await pool.query(
      `UPDATE sensors
       SET status = $1,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING *`,
      [status.toLowerCase(), id]
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Database error (patchSensorStatusModel): ${error.message}`);
  }
};

/**
 * Patch sensor heartbeat (prepare for ESP32)
 */
export const patchSensorHeartbeatModel = async (
  id,
  { battery_level, signal_strength, occupancy_status }
) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // Dynamic update building for heartbeat
    let query = "UPDATE sensors SET last_heartbeat = CURRENT_TIMESTAMP, status = 'online'";
    const params = [];
    let paramCount = 1;

    if (battery_level !== undefined && battery_level !== null) {
      query += `, battery_level = $${paramCount}`;
      params.push(battery_level);
      paramCount++;
    }

    if (signal_strength !== undefined && signal_strength !== null) {
      query += `, signal_strength = $${paramCount}`;
      params.push(signal_strength);
      paramCount++;
    }

    if (occupancy_status) {
      query += `, occupancy_status = $${paramCount}, last_reading = CURRENT_TIMESTAMP`;
      params.push(occupancy_status.toLowerCase());
      paramCount++;
    }

    query += `, updated_at = CURRENT_TIMESTAMP WHERE id = $${paramCount} RETURNING *`;
    params.push(id);

    const result = await client.query(query, params);
    const updatedSensor = result.rows[0];

    // If occupancy_status changed, reflect this in the associated parking slot
    if (updatedSensor && updatedSensor.slot_id && occupancy_status) {
      const slotStatus = occupancy_status.toLowerCase() === "occupied" ? "occupied" : "available";
      
      // Update slot status (unless it is in maintenance)
      await client.query(
        `UPDATE parking_slots
         SET status = CASE WHEN status = 'maintenance' THEN 'maintenance' ELSE $1 END
         WHERE id = $2`,
        [slotStatus, updatedSensor.slot_id]
      );
    }

    await client.query("COMMIT");
    return updatedSensor;
  } catch (error) {
    await client.query("ROLLBACK");
    throw new Error(`Database error (patchSensorHeartbeatModel): ${error.message}`);
  } finally {
    client.release();
  }
};
