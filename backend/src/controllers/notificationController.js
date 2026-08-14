import {
  getNotificationsModel,
  getUnreadCountModel,
  findNotificationByIdModel,
  markNotificationAsReadModel,
  markAllNotificationsAsReadModel,
  deleteNotificationModel,
} from "../models/notificationModel.js";

/**
 * @desc    Get current user's notifications (supports filter by type, priority, isRead)
 * @route   GET /api/notifications
 * @access  Private
 */
export const getMyNotifications = async (req, res) => {
  try {
    const userId = req.user.id;
    const { page, limit, type, priority, isRead } = req.query;

    const result = await getNotificationsModel({
      userId,
      page,
      limit,
      type,
      priority,
      isRead,
    });

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error("Get notifications error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/**
 * @desc    Get current user's unread notifications count & list
 * @route   GET /api/notifications/unread
 * @access  Private
 */
export const getUnreadNotifications = async (req, res) => {
  try {
    const userId = req.user.id;
    const count = await getUnreadCountModel(userId);
    
    // Fetch first 10 unread notifications
    const result = await getNotificationsModel({
      userId,
      page: 1,
      limit: 10,
      isRead: false,
    });

    return res.status(200).json({
      success: true,
      count,
      data: {
        notifications: result.notifications,
      },
    });
  } catch (error) {
    console.error("Get unread notifications count error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/**
 * @desc    Get a single notification by ID
 * @route   GET /api/notifications/:id
 * @access  Private
 */
export const getNotificationById = async (req, res) => {
  try {
    const userId = req.user.id;
    const notification = await findNotificationByIdModel(req.params.id);

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: "Notification not found",
      });
    }

    if (notification.user_id !== userId) {
      return res.status(403).json({
        success: false,
        message: "Access denied. You do not own this notification",
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        notification,
      },
    });
  } catch (error) {
    console.error("Get notification by ID error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/**
 * @desc    Mark a specific notification as read
 * @route   PATCH /api/notifications/:id/read
 * @access  Private
 */
export const markRead = async (req, res) => {
  try {
    const userId = req.user.id;
    const notification = await findNotificationByIdModel(req.params.id);

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: "Notification not found",
      });
    }

    if (notification.user_id !== userId) {
      return res.status(403).json({
        success: false,
        message: "Access denied. You do not own this notification",
      });
    }

    const updated = await markNotificationAsReadModel(req.params.id, userId);

    return res.status(200).json({
      success: true,
      message: "Notification marked as read",
      data: {
        notification: updated,
      },
    });
  } catch (error) {
    console.error("Mark notification read error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/**
 * @desc    Mark all unread notifications of user as read
 * @route   PATCH /api/notifications/read-all
 * @access  Private
 */
export const markReadAll = async (req, res) => {
  try {
    const userId = req.user.id;
    await markAllNotificationsAsReadModel(userId);

    return res.status(200).json({
      success: true,
      message: "All notifications marked as read",
    });
  } catch (error) {
    console.error("Mark all notifications read error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/**
 * @desc    Delete a specific notification
 * @route   DELETE /api/notifications/:id
 * @access  Private
 */
export const deleteNotification = async (req, res) => {
  try {
    const userId = req.user.id;
    const notification = await findNotificationByIdModel(req.params.id);

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: "Notification not found",
      });
    }

    if (notification.user_id !== userId) {
      return res.status(403).json({
        success: false,
        message: "Access denied. You do not own this notification",
      });
    }

    await deleteNotificationModel(req.params.id, userId);

    return res.status(200).json({
      success: true,
      message: "Notification deleted successfully",
    });
  } catch (error) {
    console.error("Delete notification error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
