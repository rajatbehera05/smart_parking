import pool from "../config/database.js";

/**
 * Notification Model - Handles database operations for notifications
 */

/**
 * Create a new notification
 */
export const createNotificationModel = async ({
  user_id,
  title,
  message,
  type,
  priority = "medium",
}) => {
  const query = `
    INSERT INTO notifications (user_id, title, message, type, priority, is_read)
    VALUES ($1, $2, $3, $4, $5, FALSE)
    RETURNING *
  `;
  const values = [user_id, title, message, type, priority];
  const result = await pool.query(query, values);
  return result.rows[0];
};

/**
 * Get notifications for a specific user with filters and pagination
 */
export const getNotificationsModel = async ({
  userId,
  page = 1,
  limit = 10,
  type = "",
  priority = "",
  isRead = null,
}) => {
  let query = `SELECT * FROM notifications WHERE user_id = $1`;
  let countQuery = `SELECT COUNT(*) FROM notifications WHERE user_id = $1`;
  const params = [userId];
  const countParams = [userId];
  let paramCount = 2;

  // Filter by type
  if (type) {
    query += ` AND type = $${paramCount}`;
    countQuery += ` AND type = $${paramCount}`;
    params.push(type);
    countParams.push(type);
    paramCount++;
  }

  // Filter by priority
  if (priority) {
    query += ` AND priority = $${paramCount}`;
    countQuery += ` AND priority = $${paramCount}`;
    params.push(priority);
    countParams.push(priority);
    paramCount++;
  }

  // Filter by read/unread status
  if (isRead !== null && isRead !== undefined && isRead !== "") {
    const isReadBool = isRead === "true" || isRead === true;
    query += ` AND is_read = $${paramCount}`;
    countQuery += ` AND is_read = $${paramCount}`;
    params.push(isReadBool);
    countParams.push(isReadBool);
    paramCount++;
  }

  // Order by latest created_at
  query += ` ORDER BY created_at DESC`;

  // Pagination
  const offset = (page - 1) * limit;
  query += ` LIMIT $${paramCount} OFFSET $${paramCount + 1}`;
  params.push(parseInt(limit, 10), parseInt(offset, 10));

  const result = await pool.query(query, params);
  const countResult = await pool.query(countQuery, countParams);

  const totalItems = parseInt(countResult.rows[0].count, 10);
  const totalPages = Math.ceil(totalItems / limit);

  return {
    notifications: result.rows,
    pagination: {
      totalItems,
      totalPages,
      currentPage: parseInt(page, 10),
      limit: parseInt(limit, 10),
    },
  };
};

/**
 * Get count of unread notifications for a user
 */
export const getUnreadCountModel = async (userId) => {
  const query = `
    SELECT COUNT(*) FROM notifications
    WHERE user_id = $1 AND is_read = FALSE
  `;
  const result = await pool.query(query, [userId]);
  return parseInt(result.rows[0].count, 10);
};

/**
 * Find single notification by ID
 */
export const findNotificationByIdModel = async (id) => {
  const query = `SELECT * FROM notifications WHERE id = $1`;
  const result = await pool.query(query, [id]);
  return result.rows[0] || null;
};

/**
 * Mark a single notification as read for a user
 */
export const markNotificationAsReadModel = async (id, userId) => {
  const query = `
    UPDATE notifications
    SET is_read = TRUE
    WHERE id = $1 AND user_id = $2
    RETURNING *
  `;
  const result = await pool.query(query, [id, userId]);
  return result.rows[0] || null;
};

/**
 * Mark all notifications as read for a user
 */
export const markAllNotificationsAsReadModel = async (userId) => {
  const query = `
    UPDATE notifications
    SET is_read = TRUE
    WHERE user_id = $1 AND is_read = FALSE
    RETURNING id, is_read
  `;
  const result = await pool.query(query, [userId]);
  return result.rows;
};

/**
 * Delete a notification
 */
export const deleteNotificationModel = async (id, userId) => {
  const query = `
    DELETE FROM notifications
    WHERE id = $1 AND user_id = $2
    RETURNING *
  `;
  const result = await pool.query(query, [id, userId]);
  return result.rows[0] || null;
};
