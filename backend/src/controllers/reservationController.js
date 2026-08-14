import {
  createReservationModel,
  findReservationByIdModel,
  getReservationsModel,
  getReservationsByUserIdModel,
  checkOverlappingReservationsModel,
  updateReservationStatusModel,
} from "../models/reservationModel.js";
import { getSlotByIdModel } from "../models/parkingSlotModel.js";
import { getVehicleByIdModel } from "../models/vehicleModel.js";
import { createNotificationModel } from "../models/notificationModel.js";
import pool from "../config/database.js";

/**
 * @desc    Create a new parking slot reservation
 * @route   POST /api/reservations
 * @access  Private
 */
export const createReservation = async (req, res) => {
  const client = await pool.connect();
  try {
    const { vehicle_id, slot_id, start_time, end_time } = req.body;
    const user_id = req.user.id;

    // 1. Validation
    if (!slot_id || !start_time || !end_time) {
      return res.status(400).json({
        success: false,
        message: "Please provide slot_id, start_time, and end_time",
      });
    }

    const start = new Date(start_time);
    const end = new Date(end_time);
    const now = new Date();

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid start_time or end_time format",
      });
    }

    if (start >= end) {
      return res.status(400).json({
        success: false,
        message: "End time must be after start time",
      });
    }

    // Add small buffer to prevent time-sync issues, but basically start time cannot be in the past
    if (start < new Date(now.getTime() - 5000)) {
      return res.status(400).json({
        success: false,
        message: "Reservation cannot start in the past",
      });
    }

    await client.query("BEGIN");

    // 2. Verify slot existence and availability
    const slot = await getSlotByIdModel(slot_id);
    if (!slot) {
      await client.query("ROLLBACK");
      return res.status(404).json({
        success: false,
        message: "Parking slot not found",
      });
    }

    if (slot.status === "maintenance") {
      await client.query("ROLLBACK");
      return res.status(400).json({
        success: false,
        message: "Cannot reserve a slot that is under maintenance",
      });
    }

    // 3. Verify vehicle existence if provided
    if (vehicle_id) {
      const vehicle = await getVehicleByIdModel(vehicle_id);
      if (!vehicle) {
        await client.query("ROLLBACK");
        return res.status(404).json({
          success: false,
          message: "Vehicle not found",
        });
      }
    }

    // 4. Check for overlapping reservations
    const isOverlapping = await checkOverlappingReservationsModel(slot_id, start_time, end_time);
    if (isOverlapping) {
      await client.query("ROLLBACK");
      return res.status(400).json({
        success: false,
        message: "This slot is already reserved for the selected time range",
      });
    }

    // Extract date for the reservation_date field (YYYY-MM-DD)
    const reservation_date = start.toISOString().split("T")[0];

    // 5. Create reservation
    const newReservation = await createReservationModel({
      user_id,
      vehicle_id: vehicle_id || null,
      slot_id,
      reservation_date,
      start_time: start.toISOString(),
      end_time: end.toISOString(),
      status: "confirmed", // auto-confirm since payments aren't required yet
    });

    // Create notification for user
    await createNotificationModel({
      user_id,
      title: "Reservation Confirmed",
      message: `Your reservation for slot ${slot.slot_number} has been confirmed starting at ${start.toLocaleString()}.`,
      type: "reservation",
      priority: "medium",
    });

    await client.query("COMMIT");

    return res.status(201).json({
      success: true,
      message: "Reservation created successfully",
      data: {
        reservation: newReservation,
      },
    });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Create reservation error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  } finally {
    client.release();
  }
};

/**
 * @desc    Get all reservations (Admin/Operator)
 * @route   GET /api/reservations
 * @access  Private
 */
export const getAllReservations = async (req, res) => {
  try {
    // Only admins or operators should see all bookings
    if (req.user.role !== "admin" && req.user.role !== "operator") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admins or operators only",
      });
    }

    const { page, limit, status } = req.query;
    const result = await getReservationsModel({ page, limit, status });

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error("Get all reservations error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/**
 * @desc    Get a specific reservation details
 * @route   GET /api/reservations/:id
 * @access  Private
 */
export const getReservationById = async (req, res) => {
  try {
    const reservation = await findReservationByIdModel(req.params.id);

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found",
      });
    }

    // Access check: Admin, operator, or the owner of the reservation
    if (
      req.user.role !== "admin" &&
      req.user.role !== "operator" &&
      reservation.user_id !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied. You do not own this reservation",
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        reservation,
      },
    });
  } catch (error) {
    console.error("Get reservation by ID error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/**
 * @desc    Get current user's reservations
 * @route   GET /api/reservations/my
 * @access  Private
 */
export const getMyReservations = async (req, res) => {
  try {
    const myReservations = await getReservationsByUserIdModel(req.user.id);
    return res.status(200).json({
      success: true,
      count: myReservations.length,
      data: {
        reservations: myReservations,
      },
    });
  } catch (error) {
    console.error("Get my reservations error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/**
 * @desc    Cancel a reservation
 * @route   PATCH /api/reservations/:id/cancel
 * @access  Private
 */
export const cancelReservation = async (req, res) => {
  try {
    const reservation = await findReservationByIdModel(req.params.id);

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found",
      });
    }

    // Access check: Only the reservation owner can cancel
    if (reservation.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Access denied. Only the owner can cancel this reservation",
      });
    }

    if (reservation.status === "cancelled") {
      return res.status(400).json({
        success: false,
        message: "Reservation is already cancelled",
      });
    }

    if (reservation.status === "completed") {
      return res.status(400).json({
        success: false,
        message: "Cannot cancel a completed reservation",
      });
    }

    const updatedReservation = await updateReservationStatusModel(req.params.id, "cancelled");

    // Create notification for user
    await createNotificationModel({
      user_id: reservation.user_id,
      title: "Reservation Cancelled",
      message: `Your reservation for slot ${reservation.slot_number || "parking slot"} has been cancelled.`,
      type: "reservation",
      priority: "medium",
    });

    return res.status(200).json({
      success: true,
      message: "Reservation cancelled successfully",
      data: {
        reservation: updatedReservation,
      },
    });
  } catch (error) {
    console.error("Cancel reservation error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
