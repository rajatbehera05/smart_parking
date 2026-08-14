"use client";

import { useMemo } from "react";
import { SensorCard, type SensorRecord } from "@/components/sensors/sensor-card";

const sensors: SensorRecord[] = [
  {
    id: "SNR-001",
    parkingSlot: "Slot A1",
    esp32Id: "ESP32-A1-01",
    status: "Online",
    source: "Live Hardware",
    signalStrength: "94%",
    connectionStatus: "Stable",
    lastUpdated: "2s ago",
    batteryStatus: "82%",
    firmwareVersion: "1.4.2",
    wifiStatus: "Connected",
    currentReading: "Vehicle Detected",
    connectionTime: "08:45",
    healthStatus: "Excellent",
    assignedSlot: "A1",
  },
  {
    id: "SNR-002",
    parkingSlot: "Slot A2",
    esp32Id: "ESP32-A2-01",
    status: "Online",
    source: "Live Hardware",
    signalStrength: "90%",
    connectionStatus: "Stable",
    lastUpdated: "5s ago",
    batteryStatus: "78%",
    firmwareVersion: "1.4.2",
    wifiStatus: "Connected",
    currentReading: "Vehicle Detected",
    connectionTime: "08:50",
    healthStatus: "Excellent",
    assignedSlot: "A2",
  },
  {
    id: "SNR-003",
    parkingSlot: "Slot B3",
    esp32Id: "ESP32-B3-01",
    status: "Warning",
    source: "Simulation",
    signalStrength: "72%",
    connectionStatus: "Intermittent",
    lastUpdated: "18s ago",
    batteryStatus: "64%",
    firmwareVersion: "1.3.8",
    wifiStatus: "Connected",
    currentReading: "Awaiting Detection",
    connectionTime: "09:05",
    healthStatus: "Monitor",
    assignedSlot: "B3",
  },
  {
    id: "SNR-004",
    parkingSlot: "Slot C4",
    esp32Id: "ESP32-C4-01",
    status: "Offline",
    source: "Simulation",
    signalStrength: "0%",
    connectionStatus: "Lost",
    lastUpdated: "2m ago",
    batteryStatus: "21%",
    firmwareVersion: "1.3.5",
    wifiStatus: "Disconnected",
    currentReading: "No Data",
    connectionTime: "07:30",
    healthStatus: "Critical",
    assignedSlot: "C4",
  },
  {
    id: "SNR-005",
    parkingSlot: "Slot D5",
    esp32Id: "ESP32-D5-01",
    status: "Updating",
    source: "Simulation",
    signalStrength: "81%",
    connectionStatus: "Updating",
    lastUpdated: "11s ago",
    batteryStatus: "73%",
    firmwareVersion: "1.4.3",
    wifiStatus: "Connected",
    currentReading: "Firmware Sync",
    connectionTime: "09:20",
    healthStatus: "Optimizing",
    assignedSlot: "D5",
  },
  {
    id: "SNR-006",
    parkingSlot: "Slot E6",
    esp32Id: "ESP32-E6-01",
    status: "Maintenance",
    source: "Simulation",
    signalStrength: "56%",
    connectionStatus: "Maintenance",
    lastUpdated: "45m ago",
    batteryStatus: "48%",
    firmwareVersion: "1.2.9",
    wifiStatus: "Connected",
    currentReading: "Scheduled Calibration",
    connectionTime: "06:00",
    healthStatus: "Maintenance",
    assignedSlot: "E6",
  },
];

type SensorGridProps = {
  onSelectSensor: (sensor: SensorRecord) => void;
};

export function SensorGrid({ onSelectSensor }: SensorGridProps) {
  const grid = useMemo(() => sensors, []);

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {grid.map((sensor) => (
        <SensorCard
          key={sensor.id}
          sensor={sensor}
          onSelect={(nextSensor) => {
            onSelectSensor(nextSensor);
          }}
        />
      ))}
    </div>
  );
}
