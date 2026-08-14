"use client";

import { motion } from "framer-motion";
import { BatteryCharging, Radio, TimerReset, Wifi } from "lucide-react";
import { SensorStatusBadge } from "@/components/sensors/sensor-status-badge";

export type SensorRecord = {
  id: string;
  parkingSlot: string;
  esp32Id: string;
  status: "Online" | "Offline" | "Warning" | "Updating" | "Maintenance";
  source: "Live Hardware" | "Simulation";
  signalStrength: string;
  connectionStatus: string;
  lastUpdated: string;
  batteryStatus?: string;
  firmwareVersion: string;
  wifiStatus: string;
  currentReading: string;
  connectionTime: string;
  healthStatus: string;
  assignedSlot: string;
  sensorType?: string;
  floor?: string;
  zone?: string;
  installationDate?: string;
  hardwareVersion?: string;
  macAddress?: string;
  lastHeartbeat?: string;
  temperature?: string;
  voltage?: string;
  connectionQuality?: string;
};

type SensorCardProps = {
  sensor: SensorRecord;
  onSelect: (sensor: SensorRecord) => void;
};

export function SensorCard({ sensor, onSelect }: SensorCardProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(sensor)}
      className="w-full rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all hover:border-slate-300 dark:border-slate-800/80 dark:bg-slate-900/70 dark:hover:border-slate-700"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">{sensor.id}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-500">{sensor.parkingSlot}</p>
        </div>
        <SensorStatusBadge status={sensor.status} source={sensor.source} />
      </div>

      <div className="mt-4 space-y-2 text-sm text-slate-400">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2"><Radio className="h-4 w-4 text-cyan-400" />ESP32</span>
          <span className="font-medium text-slate-200">{sensor.esp32Id}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2"><Wifi className="h-4 w-4 text-cyan-400" />Signal</span>
          <span className="font-medium text-slate-200">{sensor.signalStrength}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2"><TimerReset className="h-4 w-4 text-cyan-400" />Last Update</span>
          <span className="font-medium text-slate-200">{sensor.lastUpdated}</span>
        </div>
        {sensor.batteryStatus ? (
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2"><BatteryCharging className="h-4 w-4 text-cyan-400" />Battery</span>
            <span className="font-medium text-slate-200">{sensor.batteryStatus}</span>
          </div>
        ) : null}
      </div>
    </motion.button>
  );
}
