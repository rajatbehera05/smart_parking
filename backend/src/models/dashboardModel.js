import pool from "../config/database.js";

/**
 * Dashboard Model - Performs aggregate database queries for dashboard analytics
 */

/**
 * Get system overview statistics
 */
export const getOverviewStats = async () => {
  try {
    const query = `
      SELECT
        -- Slot statistics
        (SELECT COUNT(*)::INTEGER FROM parking_slots) AS total_slots,
        (SELECT COUNT(*)::INTEGER FROM parking_slots WHERE status = 'available') AS available_slots,
        (SELECT COUNT(*)::INTEGER FROM parking_slots WHERE status = 'occupied') AS occupied_slots,
        (SELECT COUNT(*)::INTEGER FROM parking_slots WHERE status = 'reserved') AS reserved_slots,
        
        -- Vehicle statistics
        (SELECT COUNT(*)::INTEGER FROM vehicles) AS total_vehicles,
        
        -- Sensor statistics
        (SELECT COUNT(*)::INTEGER FROM sensors) AS total_sensors,
        (SELECT COUNT(*)::INTEGER FROM sensors WHERE status = 'online') AS online_sensors,
        (SELECT COUNT(*)::INTEGER FROM sensors WHERE status = 'offline') AS offline_sensors,
        
        -- Session statistics
        (SELECT COUNT(*)::INTEGER FROM parking_sessions WHERE status = 'active') AS active_sessions,
        (SELECT COUNT(*)::INTEGER FROM parking_sessions WHERE status = 'completed') AS completed_sessions,
        
        -- Revenue statistics
        COALESCE((SELECT SUM(amount)::NUMERIC FROM parking_sessions WHERE status = 'completed'), 0.00) AS total_revenue,
        COALESCE((SELECT SUM(amount)::NUMERIC FROM parking_sessions WHERE status = 'completed' AND end_time >= CURRENT_DATE), 0.00) AS todays_revenue,
        
        -- Entry/exit statistics
        (SELECT COUNT(*)::INTEGER FROM parking_sessions WHERE start_time >= CURRENT_DATE) AS todays_entries,
        (SELECT COUNT(*)::INTEGER FROM parking_sessions WHERE end_time >= CURRENT_DATE) AS todays_exits
    `;

    const result = await pool.query(query);
    const row = result.rows[0];

    // Calculate occupancy percentage dynamically
    const totalSlots = row.total_slots || 0;
    const occupiedSlots = row.occupied_slots || 0;
    const occupancyPercentage = totalSlots > 0 
      ? parseFloat(((occupiedSlots / totalSlots) * 100).toFixed(2)) 
      : 0;

    return {
      ...row,
      total_revenue: parseFloat(row.total_revenue),
      todays_revenue: parseFloat(row.todays_revenue),
      occupancy_percentage: occupancyPercentage
    };
  } catch (error) {
    throw new Error(`Database error (getOverviewStats): ${error.message}`);
  }
};

/**
 * Get occupancy stats grouped by floor and zone
 */
export const getOccupancyStats = async () => {
  try {
    const query = `
      SELECT 
        floor,
        zone,
        COUNT(*)::INTEGER as total_slots,
        SUM(CASE WHEN status = 'occupied' THEN 1 ELSE 0 END)::INTEGER as occupied_slots,
        SUM(CASE WHEN status = 'available' THEN 1 ELSE 0 END)::INTEGER as available_slots,
        SUM(CASE WHEN status = 'reserved' THEN 1 ELSE 0 END)::INTEGER as reserved_slots,
        SUM(CASE WHEN status = 'maintenance' THEN 1 ELSE 0 END)::INTEGER as maintenance_slots,
        ROUND((SUM(CASE WHEN status = 'occupied' THEN 1 ELSE 0 END)::DECIMAL / COUNT(*)) * 100, 2)::FLOAT as occupancy_percentage
      FROM parking_slots
      GROUP BY floor, zone
      ORDER BY floor ASC, zone ASC
    `;

    const result = await pool.query(query);
    return result.rows;
  } catch (error) {
    throw new Error(`Database error (getOccupancyStats): ${error.message}`);
  }
};

/**
 * Get the latest 10 parking sessions with vehicle and slot details
 */
export const getRecentSessions = async (limit = 10) => {
  try {
    const query = `
      SELECT 
        ps.id,
        v.vehicle_number,
        slot.slot_number,
        ps.start_time as entry_time,
        ps.end_time as exit_time,
        ps.duration,
        ps.amount,
        ps.status
      FROM parking_sessions ps
      JOIN vehicles v ON ps.vehicle_id = v.id
      JOIN parking_slots slot ON ps.slot_id = slot.id
      ORDER BY ps.start_time DESC
      LIMIT $1
    `;

    const result = await pool.query(query, [limit]);
    return result.rows.map(row => ({
      ...row,
      amount: row.amount ? parseFloat(row.amount) : null
    }));
  } catch (error) {
    throw new Error(`Database error (getRecentSessions): ${error.message}`);
  }
};

/**
 * Get sensor status summary
 */
export const getSensorStatusStats = async () => {
  try {
    const query = `
      SELECT
        SUM(CASE WHEN status = 'online' THEN 1 ELSE 0 END)::INTEGER as online_sensors,
        SUM(CASE WHEN status = 'offline' THEN 1 ELSE 0 END)::INTEGER as offline_sensors,
        SUM(CASE WHEN status = 'maintenance' THEN 1 ELSE 0 END)::INTEGER as maintenance_sensors,
        COUNT(*)::INTEGER as total_sensors
      FROM sensors
    `;

    const result = await pool.query(query);
    return result.rows[0];
  } catch (error) {
    throw new Error(`Database error (getSensorStatusStats): ${error.message}`);
  }
};

/**
 * Get revenue breakdown and daily trends
 */
export const getRevenueStats = async () => {
  try {
    const dailyQuery = `
      SELECT COALESCE(SUM(amount)::NUMERIC, 0.00) as amount 
      FROM parking_sessions 
      WHERE status = 'completed' AND end_time >= CURRENT_DATE
    `;

    const weeklyQuery = `
      SELECT COALESCE(SUM(amount)::NUMERIC, 0.00) as amount 
      FROM parking_sessions 
      WHERE status = 'completed' AND end_time >= CURRENT_DATE - INTERVAL '6 days'
    `;

    const monthlyQuery = `
      SELECT COALESCE(SUM(amount)::NUMERIC, 0.00) as amount 
      FROM parking_sessions 
      WHERE status = 'completed' AND end_time >= CURRENT_DATE - INTERVAL '29 days'
    `;

    // Daily breakdown for the past 7 days (including today)
    const trendQuery = `
      WITH date_range AS (
        SELECT GENERATE_SERIES(
          CURRENT_DATE - INTERVAL '6 days',
          CURRENT_DATE,
          '1 day'::interval
        )::date AS day
      )
      SELECT 
        dr.day::text as date,
        COALESCE(SUM(ps.amount)::NUMERIC, 0.00)::FLOAT as revenue,
        COUNT(ps.id)::INTEGER as completed_sessions
      FROM date_range dr
      LEFT JOIN parking_sessions ps ON DATE(ps.end_time) = dr.day AND ps.status = 'completed'
      GROUP BY dr.day
      ORDER BY dr.day ASC
    `;

    const [dailyRes, weeklyRes, monthlyRes, trendRes] = await Promise.all([
      pool.query(dailyQuery),
      pool.query(weeklyQuery),
      pool.query(monthlyQuery),
      pool.query(trendQuery)
    ]);

    return {
      summary: {
        daily: parseFloat(dailyRes.rows[0].amount),
        weekly: parseFloat(weeklyRes.rows[0].amount),
        monthly: parseFloat(monthlyRes.rows[0].amount)
      },
      trend: trendRes.rows
    };
  } catch (error) {
    throw new Error(`Database error (getRevenueStats): ${error.message}`);
  }
};

/**
 * Get recent activity logs with user names
 */
export const getActivityLogs = async (limit = 20) => {
  try {
    const query = `
      SELECT 
        al.id,
        al.action,
        al.details,
        al.ip_address,
        al.created_at,
        al.user_id,
        u.name as user_name,
        u.role as user_role
      FROM activity_logs al
      LEFT JOIN users u ON al.user_id = u.id
      ORDER BY al.created_at DESC
      LIMIT $1
    `;

    const result = await pool.query(query, [limit]);
    return result.rows;
  } catch (error) {
    throw new Error(`Database error (getActivityLogs): ${error.message}`);
  }
};
