import type { NotificationSetting, SensorRecord, ZoneRecord } from "./types";

export const zones: ZoneRecord[] = [
  { id: 1, name: "Zone A", totalSlots: 120, availableSlots: 34, status: "Active" },
  { id: 2, name: "Zone B", totalSlots: 88, availableSlots: 12, status: "Maintenance" },
  { id: 3, name: "Zone C", totalSlots: 96, availableSlots: 41, status: "Active" },
  { id: 4, name: "Zone D", totalSlots: 72, availableSlots: 8, status: "Offline" },
];

export const sensors: SensorRecord[] = [
  { id: 1, sensorId: "S-1001", esp32Id: "ESP32-8F1A", status: "Connected (Live Hardware)", firmwareVersion: "v2.4.1", signalStrength: "96%", parkingSlot: "Slot A1" },
  { id: 2, sensorId: "S-1002", esp32Id: "ESP32-2C45", status: "Connected (Live Hardware)", firmwareVersion: "v2.4.1", signalStrength: "93%", parkingSlot: "Slot A2" },
  { id: 3, sensorId: "S-1003", esp32Id: "ESP32-9B11", status: "Simulation", firmwareVersion: "v2.3.9", signalStrength: "82%", parkingSlot: "Slot B1" },
  { id: 4, sensorId: "S-1004", esp32Id: "ESP32-4D37", status: "Simulation", firmwareVersion: "v2.3.9", signalStrength: "78%", parkingSlot: "Slot B2" },
  { id: 5, sensorId: "S-1005", esp32Id: "ESP32-6A93", status: "Simulation", firmwareVersion: "v2.3.9", signalStrength: "74%", parkingSlot: "Slot C4" },
  { id: 6, sensorId: "S-1006", esp32Id: "ESP32-1E02", status: "Simulation", firmwareVersion: "v2.3.9", signalStrength: "70%", parkingSlot: "Slot D3" },
];

export const notificationSettings: NotificationSetting[] = [
  { id: "email", label: "Email Notifications", enabled: true },
  { id: "sms", label: "SMS Notifications", enabled: false },
  { id: "push", label: "Push Notifications", enabled: true },
  { id: "system", label: "System Alerts", enabled: true },
  { id: "sensor", label: "Sensor Alerts", enabled: true },
  { id: "reservation", label: "Reservation Alerts", enabled: true },
  { id: "payment", label: "Payment Alerts", enabled: true },
];
