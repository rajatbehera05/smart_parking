import pool from "../config/database.js";

/**
 * Report Model - Performs analytical and aggregate queries for system statistics
 */

/**
 * Helper to build date range filters in SQL queries
 */
const buildDateFilter = (field, from, to, params, paramIndexStart = 1) => {
  let clause = "";
  let idx = paramIndexStart;
  
  if (from) {
    clause += ` AND ${field} >= $${idx}`;
    params.push(`${from} 00:00:00`);
    idx++;
  }
  
  if (to) {
    clause += ` AND ${field} <= $${idx}`;
    params.push(`${to} 23:59:59`);
    idx++;
  }
  
  return { clause, nextIndex: idx };
};

/**
 * 1. Parking Report Model
 */
export const getParkingReportModel = async ({ from, to }) => {
  const params = [];
  const { clause, nextIndex } = buildDateFilter("start_time", from, to, params, 1);

  // Totals & Averages
  const statsQuery = `
    SELECT 
      COUNT(*) as total_sessions,
      COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_sessions,
      COUNT(CASE WHEN status = 'active' THEN 1 END) as active_sessions,
      ROUND(COALESCE(AVG(duration), 0), 2) as avg_duration_minutes
    FROM parking_sessions
    WHERE 1=1 ${clause}
  `;

  // Daily parking counts
  const dailyQuery = `
    SELECT 
      DATE(start_time) as date,
      COUNT(*) as session_count
    FROM parking_sessions
    WHERE 1=1 ${clause}
    GROUP BY DATE(start_time)
    ORDER BY DATE(start_time) ASC
  `;

  const statsResult = await pool.query(statsQuery, params);
  const dailyResult = await pool.query(dailyQuery, params);

  return {
    summary: statsResult.rows[0],
    dailyTrends: dailyResult.rows,
  };
};

/**
 * 2. Revenue Report Model
 */
export const getRevenueReportModel = async ({ from, to }) => {
  const params = [];
  const { clause } = buildDateFilter("start_time", from, to, params, 1);

  // Overall aggregates
  const statsQuery = `
    SELECT 
      ROUND(COALESCE(SUM(amount), 0), 2) as total_revenue,
      ROUND(COALESCE(AVG(amount), 0), 2) as avg_revenue_per_session
    FROM parking_sessions
    WHERE status = 'completed' ${clause}
  `;

  // Daily revenue
  const dailyQuery = `
    SELECT 
      DATE(start_time) as date,
      ROUND(COALESCE(SUM(amount), 0), 2) as revenue
    FROM parking_sessions
    WHERE status = 'completed' ${clause}
    GROUP BY DATE(start_time)
    ORDER BY DATE(start_time) ASC
  `;

  // Weekly revenue
  const weeklyQuery = `
    SELECT 
      DATE_TRUNC('week', start_time) as week,
      ROUND(COALESCE(SUM(amount), 0), 2) as revenue
    FROM parking_sessions
    WHERE status = 'completed' ${clause}
    GROUP BY DATE_TRUNC('week', start_time)
    ORDER BY DATE_TRUNC('week', start_time) ASC
  `;

  // Monthly revenue
  const monthlyQuery = `
    SELECT 
      DATE_TRUNC('month', start_time) as month,
      ROUND(COALESCE(SUM(amount), 0), 2) as revenue
    FROM parking_sessions
    WHERE status = 'completed' ${clause}
    GROUP BY DATE_TRUNC('month', start_time)
    ORDER BY DATE_TRUNC('month', start_time) ASC
  `;

  const statsResult = await pool.query(statsQuery, params);
  const dailyResult = await pool.query(dailyQuery, params);
  const weeklyResult = await pool.query(weeklyQuery, params);
  const monthlyResult = await pool.query(monthlyQuery, params);

  return {
    summary: statsResult.rows[0],
    dailyRevenue: dailyResult.rows,
    weeklyRevenue: weeklyResult.rows,
    monthlyRevenue: monthlyResult.rows,
  };
};

/**
 * 3. Occupancy Report Model
 */
export const getOccupancyReportModel = async () => {
  // Average occupancy (percentage of currently occupied slots)
  const avgOccupancyQuery = `
    SELECT 
      COUNT(*) as total_slots,
      COUNT(CASE WHEN status = 'occupied' THEN 1 END) as occupied_slots,
      COUNT(CASE WHEN status = 'available' THEN 1 END) as available_slots,
      COUNT(CASE WHEN status = 'reserved' THEN 1 END) as reserved_slots,
      COUNT(CASE WHEN status = 'maintenance' THEN 1 END) as maintenance_slots,
      ROUND((COUNT(CASE WHEN status = 'occupied' THEN 1 END)::numeric / COUNT(*)::numeric) * 100, 2) as current_occupancy_rate
    FROM parking_slots
  `;

  // Occupancy by slot (historical usage frequency)
  const occupancyBySlotQuery = `
    SELECT 
      s.id,
      s.slot_number,
      s.floor,
      s.zone,
      COUNT(ps.id) as total_sessions,
      COALESCE(SUM(ps.duration), 0) as total_duration_minutes
    FROM parking_slots s
    LEFT JOIN parking_sessions ps ON s.id = ps.slot_id
    GROUP BY s.id, s.slot_number, s.floor, s.zone
    ORDER BY total_sessions DESC
  `;

  // Occupancy by floor and zone
  const occupancyByFloorZoneQuery = `
    SELECT 
      floor,
      zone,
      COUNT(*) as total_slots,
      COUNT(CASE WHEN status = 'occupied' THEN 1 END) as occupied_slots,
      ROUND((COUNT(CASE WHEN status = 'occupied' THEN 1 END)::numeric / COUNT(*)::numeric) * 100, 2) as occupancy_rate
    FROM parking_slots
    GROUP BY floor, zone
    ORDER BY floor ASC, zone ASC
  `;

  // Peak occupancy hours (hours of the day with most started sessions)
  const peakOccupancyQuery = `
    SELECT 
      EXTRACT(HOUR FROM start_time) as hour_of_day,
      COUNT(*) as session_starts
    FROM parking_sessions
    GROUP BY EXTRACT(HOUR FROM start_time)
    ORDER BY session_starts DESC
    LIMIT 5
  `;

  const avgOccupancy = await pool.query(avgOccupancyQuery);
  const occupancyBySlot = await pool.query(occupancyBySlotQuery);
  const occupancyByFloorZone = await pool.query(occupancyByFloorZoneQuery);
  const peakOccupancy = await pool.query(peakOccupancyQuery);

  return {
    currentStatus: avgOccupancy.rows[0],
    occupancyBySlot: occupancyBySlot.rows,
    occupancyByFloorZone: occupancyByFloorZone.rows,
    peakHours: peakOccupancy.rows,
  };
};

/**
 * 4. Vehicle Report Model
 */
export const getVehicleReportModel = async () => {
  // Total registered vehicles
  const totalVehiclesQuery = `SELECT COUNT(*) as total_registered_vehicles FROM vehicles`;
  
  // Most frequently parked vehicles
  const frequentVehiclesQuery = `
    SELECT 
      v.id,
      v.vehicle_number,
      v.owner_name,
      v.vehicle_type,
      COUNT(ps.id) as sessions_count,
      ROUND(COALESCE(AVG(ps.duration), 0), 2) as avg_duration_minutes
    FROM vehicles v
    JOIN parking_sessions ps ON v.id = ps.vehicle_id
    GROUP BY v.id, v.vehicle_number, v.owner_name, v.vehicle_type
    ORDER BY sessions_count DESC
    LIMIT 10
  `;

  // Parking frequency by vehicle type
  const typeDistributionQuery = `
    SELECT 
      v.vehicle_type,
      COUNT(ps.id) as session_count
    FROM vehicles v
    JOIN parking_sessions ps ON v.id = ps.vehicle_id
    GROUP BY v.vehicle_type
    ORDER BY session_count DESC
  `;

  const totalRes = await pool.query(totalVehiclesQuery);
  const frequentRes = await pool.query(frequentVehiclesQuery);
  const typeDistRes = await pool.query(typeDistributionQuery);

  return {
    totalVehicles: parseInt(totalRes.rows[0].total_registered_vehicles, 10),
    mostFrequentVehicles: frequentRes.rows,
    distributionByType: typeDistRes.rows,
  };
};

/**
 * 5. Sensor Report Model
 */
export const getSensorReportModel = async () => {
  // Totals by status
  const sensorStatusQuery = `
    SELECT 
      COUNT(*) as total_sensors,
      COUNT(CASE WHEN status = 'online' THEN 1 END) as online_sensors,
      COUNT(CASE WHEN status = 'offline' THEN 1 END) as offline_sensors,
      COUNT(CASE WHEN status = 'maintenance' THEN 1 END) as maintenance_sensors
    FROM sensors
  `;

  // Battery alarms (under 20%)
  const lowBatteryQuery = `
    SELECT id, sensor_id, battery_level, status
    FROM sensors
    WHERE battery_level < 20
    ORDER BY battery_level ASC
  `;

  // Count of sensor alerts in notifications
  const alertsQuery = `
    SELECT COUNT(*) as total_sensor_alerts
    FROM notifications
    WHERE type = 'sensor'
  `;

  const statusRes = await pool.query(sensorStatusQuery);
  const lowBatteryRes = await pool.query(lowBatteryQuery);
  const alertsRes = await pool.query(alertsQuery);

  return {
    summary: statusRes.rows[0],
    lowBatterySensors: lowBatteryRes.rows,
    sensorAlertsCount: parseInt(alertsRes.rows[0].total_sensor_alerts, 10),
  };
};

/**
 * 6. Summary Report Model
 */
export const getSummaryReportModel = async ({ from, to }) => {
  const params = [];
  const { clause } = buildDateFilter("start_time", from, to, params, 1);

  const statsQuery = `
    SELECT
      (SELECT COUNT(*) FROM users) as total_users,
      (SELECT COUNT(*) FROM parking_slots) as total_slots,
      (SELECT COUNT(*) FROM sensors) as total_sensors,
      (SELECT COUNT(*) FROM vehicles) as total_vehicles,
      (SELECT COUNT(*) FROM parking_sessions WHERE status = 'active') as active_sessions,
      (SELECT COUNT(*) FROM parking_sessions WHERE 1=1 ${clause}) as total_sessions,
      (SELECT ROUND(COALESCE(SUM(amount), 0), 2) FROM parking_sessions WHERE status = 'completed' ${clause}) as total_revenue
  `;

  const result = await pool.query(statsQuery, params);
  return result.rows[0];
};
