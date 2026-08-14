import express from "express";
import {
  getMyNotifications,
  getUnreadNotifications,
  getNotificationById,
  markRead,
  markReadAll,
  deleteNotification,
} from "../controllers/notificationController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// All notification endpoints are protected by default
router.get("/", protect, getMyNotifications);
router.get("/unread", protect, getUnreadNotifications);
router.get("/:id", protect, getNotificationById);
router.patch("/read-all", protect, markReadAll);
router.patch("/:id/read", protect, markRead);
router.delete("/:id", protect, deleteNotification);

export default router;
