import {
  getOverviewStats,
  getOccupancyStats,
  getRecentSessions,
  getSensorStatusStats,
  getRevenueStats,
  getActivityLogs
} from "../models/dashboardModel.js";

/**
 * Controller for Dashboard Analytics operations
 */

/**
 * GET /api/dashboard/overview
 * Get high-level system overview stats
 */
export const getOverview = async (req, res) => {
  try {
    const stats = await getOverviewStats();
    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching dashboard overview",
      error: error.message
    });
  }
};

/**
 * GET /api/dashboard/occupancy
 * Get parking occupancy statistics grouped by floor and zone
 */
export const getOccupancy = async (req, res) => {
  try {
    const occupancy = await getOccupancyStats();
    res.status(200).json({
      success: true,
      data: occupancy
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching occupancy statistics",
      error: error.message
    });
  }
};

/**
 * GET /api/dashboard/recent-sessions
 * Get list of latest parking sessions
 */
export const getRecentSessionsList = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit, 10) || 10;
    
    if (limit < 1) {
      return res.status(400).json({
        success: false,
        message: "Limit parameter must be greater than 0"
      });
    }

    const sessions = await getRecentSessions(limit);
    res.status(200).json({
      success: true,
      data: sessions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching recent sessions",
      error: error.message
    });
  }
};

/**
 * GET /api/dashboard/sensor-status
 * Get online, offline and maintenance sensors counts
 */
export const getSensorStatus = async (req, res) => {
  try {
    const sensorStats = await getSensorStatusStats();
    res.status(200).json({
      success: true,
      data: sensorStats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching sensor status statistics",
      error: error.message
    });
  }
};

/**
 * GET /api/dashboard/revenue
 * Get revenue breakdown (daily, weekly, monthly) and trend
 */
export const getRevenue = async (req, res) => {
  try {
    const revenue = await getRevenueStats();
    res.status(200).json({
      success: true,
      data: revenue
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching revenue statistics",
      error: error.message
    });
  }
};

/**
 * GET /api/dashboard/activity
 * Get recent system activities in descending order
 */
export const getActivity = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit, 10) || 20;

    if (limit < 1) {
      return res.status(400).json({
        success: false,
        message: "Limit parameter must be greater than 0"
      });
    }

    const activity = await getActivityLogs(limit);
    res.status(200).json({
      success: true,
      data: activity
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching recent activities",
      error: error.message
    });
  }
};
