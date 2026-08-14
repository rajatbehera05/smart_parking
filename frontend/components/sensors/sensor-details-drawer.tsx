"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  BatteryCharging,
  Clock3,
  Radio,
  ShieldCheck,
  Wifi,
  Zap,
  X,
  Thermometer,
  Cpu,
  Settings,
  Eye
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SensorRecord } from "@/components/sensors/sensor-card";
import { SensorStatusBadge } from "@/components/sensors/sensor-status-badge";

type SensorDetailsDrawerProps = {
  sensor: SensorRecord | null;
  open: boolean;
  onClose: () => void;
  onRestart?: (id: string) => void;
  onCalibrate?: (id: string) => void;
};

export function SensorDetailsDrawer({
  sensor,
  open,
  onClose,
  onRestart,
  onCalibrate
}: SensorDetailsDrawerProps) {
  if (!sensor) return null;

  // Derive extra details using dummy values based on sensor ID
  const typeVal = sensor.sensorType || "Ultrasonic";
  const floorVal = sensor.floor || "Floor 1";
  const zoneVal = sensor.zone || "Zone A";
  const installationVal = sensor.installationDate || "2024-11-12";
  const hardwareVal = sensor.hardwareVersion || "ESP32-S3 Rev 1.0";
  const macVal = sensor.macAddress || `00:1A:2B:3C:${sensor.id.replace("SNR-", "")}:5E`;
  const heartbeatVal = sensor.lastHeartbeat || sensor.lastUpdated;
  const tempVal = sensor.temperature || "24.5 °C";
  const voltVal = sensor.voltage || "3.3 V";
  const qualityVal = sensor.connectionQuality || (parseInt(sensor.signalStrength) > 80 ? "Excellent" : "Stable");

  return (
    <AnimatePresence>
      {open ? (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm dark:bg-slate-950/80"
            onClick={onClose}
          />

          {/* Slide out Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="fixed right-0 top-0 z-50 h-full w-full max-w-md border-l border-slate-200 bg-white p-6 shadow-2xl overflow-y-auto text-slate-900 dark:border-slate-800 dark:bg-slate-950/95 dark:text-slate-100"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800/80 pb-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-500">Sensor Diagnostics</p>
                <h3 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white font-mono">{sensor.id}</h3>
              </div>
              <div className="flex items-center gap-2">
                <SensorStatusBadge status={sensor.status} source={sensor.source} />
                <button
                  onClick={onClose}
                  className="p-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors dark:border-slate-800 dark:bg-slate-900/60 dark:hover:bg-slate-800 dark:text-slate-400 dark:hover:text-white"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* Core Stats Overview */}
            <div className="mt-6 space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-400 flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-indigo-600 dark:text-cyan-400" />
                Location & Device specs
              </h4>

              <div className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4.5 text-xs text-slate-700 dark:border-slate-850 dark:bg-slate-900/40 dark:text-slate-300">
                <DetailRow label="Assigned Slot" value={sensor.parkingSlot} icon={<ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />} />
                <DetailRow label="Sensor Type" value={typeVal} icon={<Cpu className="h-3.5 w-3.5 text-cyan-400" />} />
                <DetailRow label="Floor & Zone" value={`${floorVal} • ${zoneVal}`} icon={<Radio className="h-3.5 w-3.5 text-cyan-400" />} />
                <DetailRow label="MAC Address" value={macVal} icon={<Radio className="h-3.5 w-3.5 text-cyan-400" />} />
                <DetailRow label="Installation Date" value={installationVal} icon={<Clock3 className="h-3.5 w-3.5 text-cyan-400" />} />
                <DetailRow label="Hardware Version" value={hardwareVal} icon={<Cpu className="h-3.5 w-3.5 text-cyan-400" />} />
                <DetailRow label="Firmware Version" value={sensor.firmwareVersion} icon={<Zap className="h-3.5 w-3.5 text-cyan-400" />} />
              </div>
            </div>

            {/* Health & Diagnostic parameters */}
            <div className="mt-6 space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Activity className="h-4 w-4 text-cyan-400" />
                Telemetry Diagnostics
              </h4>

              <div className="grid gap-3 rounded-2xl border border-slate-850 bg-slate-900/40 p-4.5 text-xs text-slate-300">
                <DetailRow label="WiFi Signal Strength" value={`${sensor.signalStrength} (${qualityVal})`} icon={<Wifi className="h-3.5 w-3.5 text-cyan-400" />} />
                <DetailRow label="Last Heartbeat" value={heartbeatVal} icon={<Clock3 className="h-3.5 w-3.5 text-cyan-400" />} />
                <DetailRow label="Battery Level" value={sensor.batteryStatus || "82%"} icon={<BatteryCharging className="h-3.5 w-3.5 text-cyan-400" />} />
                <DetailRow label="Voltage Level" value={voltVal} icon={<Zap className="h-3.5 w-3.5 text-cyan-400" />} />
                <DetailRow label="Core Temperature" value={tempVal} icon={<Thermometer className="h-3.5 w-3.5 text-cyan-400" />} />
                <DetailRow label="Occupancy Status" value={sensor.status === "Online" ? "Occupied" : "Awaiting sync"} icon={<Activity className="h-3.5 w-3.5 text-cyan-400" />} />
                <DetailRow label="Current Reading" value={sensor.currentReading} icon={<Activity className="h-3.5 w-3.5 text-cyan-400" />} />
              </div>
            </div>

            {/* Actions Panel */}
            <div className="mt-7 pt-5 border-t border-slate-800/80 space-y-2.5">
              {onRestart && (
                <Button
                  onClick={() => {
                    onRestart(sensor.id);
                    onClose();
                  }}
                  className="w-full justify-center bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold h-11 rounded-xl"
                >
                  Restart Sensor
                </Button>
              )}
              {onCalibrate && (
                <Button
                  onClick={() => {
                    onCalibrate(sensor.id);
                    onClose();
                  }}
                  variant="outline"
                  className="w-full justify-center border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-200 h-11 rounded-xl"
                >
                  Calibrate Thresholds
                </Button>
              )}
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}

type DetailRowProps = {
  label: string;
  value: string;
  icon: React.ReactNode;
};

function DetailRow({ label, value, icon }: DetailRowProps) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-slate-850/80 pb-3 last:border-b-0 last:pb-0">
      <div className="flex items-center gap-2 text-slate-400">
        {icon}
        <span>{label}</span>
      </div>
      <span className="text-right font-medium text-white">{value}</span>
    </div>
  );
}
