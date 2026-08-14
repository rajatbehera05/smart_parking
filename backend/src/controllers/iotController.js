import pool from "../config/database.js";
import { createNotificationModel } from "../models/notificationModel.js";

/**
 * POST /api/iot/sensor/update
 * Receive state updates from ESP32
 */
export const updateSensorState = async (req, res) => {
  const client = await pool.connect();
  try {
    const { sensor_id, slot_id, occupancy_status, battery_level, signal_strength, distance_value } = req.body;

    // 1. Validation
    if (!sensor_id || !slot_id || !occupancy_status) {
      return res.status(400).json({
        success: false,
        message: "Please provide sensor_id, slot_id, and occupancy_status",
      });
    }

    const occupancy = occupancy_status.toLowerCase();
    if (occupancy !== "occupied" && occupancy !== "available") {
      return res.status(400).json({
        success: false,
        message: "occupancy_status must be either 'occupied' or 'available'",
      });
    }

    await client.query("BEGIN");

    // 2. Verify sensor existence
    const sensorCheck = await client.query("SELECT * FROM sensors WHERE sensor_id = $1", [sensor_id]);
    if (sensorCheck.rows.length === 0) {
      await client.query("ROLLBACK");
      return res.status(404).json({
        success: false,
        message: `Sensor with sensor_id '${sensor_id}' not found`,
      });
    }
    const dbSensor = sensorCheck.rows[0];

    // 3. Verify slot existence
    const slotCheck = await client.query("SELECT * FROM parking_slots WHERE id = $1", [slot_id]);
    if (slotCheck.rows.length === 0) {
      await client.query("ROLLBACK");
      return res.status(404).json({
        success: false,
        message: `Parking slot with ID '${slot_id}' not found`,
      });
    }
    const dbSlot = slotCheck.rows[0];

    // 4. Update Sensor fields
    const battery = battery_level !== undefined ? parseInt(battery_level, 10) : dbSensor.battery_level;
    const signal = signal_strength !== undefined ? parseInt(signal_strength, 10) : dbSensor.signal_strength;
    
    // We can save distance/value in signal_strength or other custom logic, but let's just update standard columns
    await client.query(
      `UPDATE sensors 
       SET occupancy_status = $1, battery_level = $2, signal_strength = $3, last_reading = CURRENT_TIMESTAMP, last_heartbeat = CURRENT_TIMESTAMP, status = 'online'
       WHERE id = $4`,
      [occupancy, battery, signal, dbSensor.id]
    );

    // Trigger low battery alerts if needed
    if (battery !== undefined && battery !== null && battery < 20) {
      const admins = await client.query("SELECT id FROM users WHERE role IN ('admin', 'operator')");
      for (const row of admins.rows) {
        await createNotificationModel({
          user_id: row.id,
          title: "Sensor Low Battery Alert",
          message: `Sensor ${sensor_id} battery is critical (${battery}%).`,
          type: "sensor",
          priority: "critical",
        });
      }
    }

    let sessionMessage = "";
    let affectedSession = null;

    if (occupancy === "occupied") {
      // 5. Update parking slot status to occupied
      // We also want to record the vehicle number in the slot. Let's see if we have an active reservation
      const resCheck = await client.query(
        `SELECT * FROM reservations 
         WHERE slot_id = $1 AND status = 'confirmed' AND start_time <= CURRENT_TIMESTAMP AND end_time >= CURRENT_TIMESTAMP
         LIMIT 1`,
        [slot_id]
      );

      let vehicleId = null;
      let userId = null;
      let vehicleNumber = "GUEST-VEHICLE";

      if (resCheck.rows.length > 0) {
        const reservation = resCheck.rows[0];
        vehicleId = reservation.vehicle_id;
        userId = reservation.user_id;

        // Retrieve vehicle number
        if (vehicleId) {
          const vehCheck = await client.query("SELECT vehicle_number FROM vehicles WHERE id = $1", [vehicleId]);
          if (vehCheck.rows.length > 0) {
            vehicleNumber = vehCheck.rows[0].vehicle_number;
          }
        }
      }

      // If no vehicleId resolved, get/create guest vehicle
      if (!vehicleId) {
        const guestVehCheck = await client.query("SELECT id, vehicle_number FROM vehicles WHERE vehicle_number = 'GUEST-VEHICLE' LIMIT 1");
        if (guestVehCheck.rows.length > 0) {
          vehicleId = guestVehCheck.rows[0].id;
        } else {
          const createGuest = await client.query(
            `INSERT INTO vehicles (vehicle_number, owner_name, owner_phone, vehicle_type, vehicle_brand, vehicle_model, vehicle_color)
             VALUES ('GUEST-VEHICLE', 'Guest Owner', '0000000000', 'Car', 'Guest', 'Guest', 'White')
             RETURNING id`
          );
          vehicleId = createGuest.rows[0].id;
        }
      }

      // Update slot occupancy status in DB
      await client.query(
        "UPDATE parking_slots SET status = 'occupied', vehicle_number = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2",
        [vehicleNumber, slot_id]
      );

      // Check if session is already active for this slot
      const actSessCheck = await client.query(
        "SELECT * FROM parking_sessions WHERE slot_id = $1 AND status = 'active' LIMIT 1",
        [slot_id]
      );

      if (actSessCheck.rows.length === 0) {
        // Start new parking session
        const createSess = await client.query(
          `INSERT INTO parking_sessions (vehicle_id, slot_id, user_id, start_time, status, payment_status, amount)
           VALUES ($1, $2, $3, CURRENT_TIMESTAMP, 'active', 'pending', 0.00)
           RETURNING *`,
          [vehicleId, slot_id, userId]
        );
        affectedSession = createSess.rows[0];
        sessionMessage = "New parking session auto-started";

        // Notify user if session starts
        if (userId) {
          await createNotificationModel({
            user_id: userId,
            title: "Parking Session Auto-Started",
            message: `Your reservation slot ${dbSlot.slot_number} has been occupied. Session started.`,
            type: "parking",
            priority: "low",
          });
        }
      } else {
        affectedSession = actSessCheck.rows[0];
        sessionMessage = "Slot occupancy updated, session already active";
      }

    } else if (occupancy === "available") {
      // 6. Update parking slot status to available
      await client.query(
        "UPDATE parking_slots SET status = 'available', vehicle_number = NULL, updated_at = CURRENT_TIMESTAMP WHERE id = $1",
        [slot_id]
      );

      // End related active parking session
      const actSessCheck = await client.query(
        "SELECT * FROM parking_sessions WHERE slot_id = $1 AND status = 'active' LIMIT 1",
        [slot_id]
      );

      if (actSessCheck.rows.length > 0) {
        const session = actSessCheck.rows[0];
        const endTime = new Date();
        const startTime = new Date(session.start_time);
        
        // Calculate duration (minimum 1 min)
        const duration = Math.max(1, Math.ceil((endTime - startTime) / (1000 * 60)));
        const ratePerHour = 5.00;
        const durationHours = Math.ceil(duration / 60);
        const amount = parseFloat((durationHours * ratePerHour).toFixed(2));

        const updateSess = await client.query(
          `UPDATE parking_sessions 
           SET end_time = $1, duration = $2, amount = $3, status = 'completed', updated_at = CURRENT_TIMESTAMP
           WHERE id = $4
           RETURNING *`,
          [endTime, duration, amount, session.id]
        );

        affectedSession = updateSess.rows[0];
        sessionMessage = "Parking session auto-completed";

        // Notify user if session ends
        if (session.user_id) {
          await createNotificationModel({
            user_id: session.user_id,
            title: "Parking Session Ended",
            message: `Your parking session for slot ${dbSlot.slot_number} ended. Duration: ${duration} mins. Fee: $${amount}.`,
            type: "parking",
            priority: "low",
          });
        }
      } else {
        sessionMessage = "Slot cleared, no active session was found";
      }
    }

    await client.query("COMMIT");

    return res.status(200).json({
      success: true,
      message: "IoT state update processed successfully",
      sessionMessage,
      data: {
        sensor_id,
        slot_id,
        occupancy_status: occupancy,
        session: affectedSession,
      },
    });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("IoT state update error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while processing IoT state update",
    });
  } finally {
    client.release();
  }
};

/**
 * GET /api/iot/sensors
 * Get list of all sensors (IoT view)
 */
export const getIoTSensors = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, sensor_id, slot_id, occupancy_status, status, battery_level, signal_strength, last_reading FROM sensors"
    );
    return res.status(200).json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.error("IoT get sensors error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/**
 * GET /api/iot/sensors/:id/status
 * Get occupancy status of specific sensor
 */
export const getIoTSensorStatus = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT sensor_id, occupancy_status, status, last_reading FROM sensors WHERE sensor_id = $1",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Sensor not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    console.error("IoT get sensor status error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
