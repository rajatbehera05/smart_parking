import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import "./config/database.js";
import authRoutes from "./routes/authRoutes.js";
import parkingRoutes from "./routes/parkingRoutes.js";
import parkingSlotRoutes from "./routes/parkingSlotRoutes.js";
import sensorRoutes from "./routes/sensorRoutes.js";
import vehicleRoutes from "./routes/vehicleRoutes.js";
import parkingSessionRoutes from "./routes/parkingSessionRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import reservationRoutes from "./routes/reservationRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import iotRoutes from "./routes/iotRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home Route
app.get("/", (req, res) => {
  res.send("🚗 Smart Parking Backend Running...");
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/parking", parkingRoutes);
app.use("/api/slots", parkingSlotRoutes);
app.use("/api/sensors", sensorRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/sessions", parkingSessionRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/reservations", reservationRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/iot", iotRoutes);

export default app;