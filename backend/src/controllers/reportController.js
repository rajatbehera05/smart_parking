import {
  getParkingReportModel,
  getRevenueReportModel,
  getOccupancyReportModel,
  getVehicleReportModel,
  getSensorReportModel,
  getSummaryReportModel,
} from "../models/reportModel.js";

/**
 * Helper to validate date string (YYYY-MM-DD)
 */
const isValidDate = (dateString) => {
  if (!dateString) return false;
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(dateString)) return false;
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date.getTime());
};

/**
 * Helper to verify role access
 */
const checkReportAccess = (req, res) => {
  if (req.user.role !== "admin" && req.user.role !== "operator") {
    res.status(403).json({
      success: false,
      message: "Access denied. Admins or operators only",
    });
    return false;
  }
  return true;
};

/**
 * Helper to extract and validate date filters
 */
const getDateFilters = (req, res) => {
  const { from, to } = req.query;

  if (from && !isValidDate(from)) {
    res.status(400).json({
      success: false,
      message: "Invalid 'from' date format. Use YYYY-MM-DD",
    });
    return null;
  }

  if (to && !isValidDate(to)) {
    res.status(400).json({
      success: false,
      message: "Invalid 'to' date format. Use YYYY-MM-DD",
    });
    return null;
  }

  if (from && to && new Date(from) > new Date(to)) {
    res.status(400).json({
      success: false,
      message: "'from' date cannot be after 'to' date",
    });
    return null;
  }

  return { from: from || null, to: to || null };
};

/**
 * GET /api/reports/parking
 */
export const getParkingReport = async (req, res) => {
  try {
    if (!checkReportAccess(req, res)) return;
    const filters = getDateFilters(req, res);
    if (!filters) return;

    const data = await getParkingReportModel(filters);
    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Get parking report error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/**
 * GET /api/reports/revenue
 */
export const getRevenueReport = async (req, res) => {
  try {
    if (!checkReportAccess(req, res)) return;
    const filters = getDateFilters(req, res);
    if (!filters) return;

    const data = await getRevenueReportModel(filters);
    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Get revenue report error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/**
 * GET /api/reports/occupancy
 */
export const getOccupancyReport = async (req, res) => {
  try {
    if (!checkReportAccess(req, res)) return;
    // Occupancy report generally measures current states + historical trends
    const data = await getOccupancyReportModel();
    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Get occupancy report error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/**
 * GET /api/reports/vehicles
 */
export const getVehicleReport = async (req, res) => {
  try {
    if (!checkReportAccess(req, res)) return;
    const data = await getVehicleReportModel();
    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Get vehicle report error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/**
 * GET /api/reports/sensors
 */
export const getSensorReport = async (req, res) => {
  try {
    if (!checkReportAccess(req, res)) return;
    const data = await getSensorReportModel();
    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Get sensor report error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/**
 * GET /api/reports/summary
 */
export const getSummaryReport = async (req, res) => {
  try {
    if (!checkReportAccess(req, res)) return;
    const filters = getDateFilters(req, res);
    if (!filters) return;

    const data = await getSummaryReportModel(filters);
    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Get summary report error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
