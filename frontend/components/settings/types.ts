export type SettingsTabKey =
  | "general"
  | "parking"
  | "zones"
  | "sensors"
  | "pricing"
  | "notifications"
  | "security"
  | "appearance"
  | "backup"
  | "system";

export type SettingsTab = {
  id: SettingsTabKey;
  label: string;
  description: string;
};

export type ZoneRecord = {
  id: number;
  name: string;
  totalSlots: number;
  availableSlots: number;
  status: "Active" | "Maintenance" | "Offline";
};

export type SensorRecord = {
  id: number;
  sensorId: string;
  esp32Id: string;
  status: "Connected (Live Hardware)" | "Simulation";
  firmwareVersion: string;
  signalStrength: string;
  parkingSlot: string;
};

export type NotificationSetting = {
  id: string;
  label: string;
  enabled: boolean;
};
