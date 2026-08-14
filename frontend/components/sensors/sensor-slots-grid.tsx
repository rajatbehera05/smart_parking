"use client";

import { SensorRecord } from "@/components/sensors/sensor-card";
import { motion } from "framer-motion";
import { Battery, Wifi, Info } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

interface SensorSlotsGridProps {
  sensors: SensorRecord[];
  onSelectSlot: (sensor: SensorRecord) => void;
}

export function SensorSlotsGrid({ sensors, onSelectSlot }: SensorSlotsGridProps) {
  
  const getStatusColor = (status: SensorRecord["status"]) => {
    switch (status) {
      case "Online":
        return {
          bg: "bg-emerald-500/10 hover:bg-emerald-500/20",
          border: "border-emerald-500/30 hover:border-emerald-500",
          dot: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]",
          text: "text-emerald-400"
        };
      case "Offline":
        return {
          bg: "bg-slate-800/20 hover:bg-slate-800/40",
          border: "border-slate-800 hover:border-slate-600",
          dot: "bg-slate-500 shadow-[0_0_8px_rgba(100,116,139,0.3)]",
          text: "text-slate-400"
        };
      case "Warning":
        return {
          bg: "bg-amber-500/10 hover:bg-amber-500/20",
          border: "border-amber-500/30 hover:border-amber-500",
          dot: "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.5)]",
          text: "text-amber-400"
        };
      case "Updating":
        return {
          bg: "bg-cyan-500/10 hover:bg-cyan-500/20",
          border: "border-cyan-500/30 hover:border-cyan-500",
          dot: "bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]",
          text: "text-cyan-400"
        };
      case "Maintenance":
        return {
          bg: "bg-fuchsia-500/10 hover:bg-fuchsia-500/20",
          border: "border-fuchsia-500/30 hover:border-fuchsia-500",
          dot: "bg-fuchsia-400 shadow-[0_0_8px_rgba(192,38,211,0.5)]",
          text: "text-fuchsia-400"
        };
      default:
        return {
          bg: "bg-slate-900/40 hover:bg-slate-900/60",
          border: "border-slate-800 hover:border-slate-700",
          dot: "bg-slate-500",
          text: "text-slate-400"
        };
    }
  };

  return (
    <Card className="border border-slate-800 bg-slate-900/60 backdrop-blur-md rounded-2xl">
      <CardHeader className="pb-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
            Live Parking Slot Occupancy Grid
          </CardTitle>
          <CardDescription className="text-slate-400">
            Interactive floor plan mapping individual slot detection statuses.
          </CardDescription>
        </div>
        
        {/* Status Indicators */}
        <div className="flex flex-wrap gap-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-950/40 border border-slate-800"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Available</span>
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-950/40 border border-slate-800"><span className="h-2 w-2 rounded-full bg-amber-400" /> Occupied / Warning</span>
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-950/40 border border-slate-800"><span className="h-2 w-2 rounded-full bg-cyan-400" /> Updating</span>
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-950/40 border border-slate-800"><span className="h-2 w-2 rounded-full bg-slate-400" /> Offline</span>
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-950/40 border border-slate-800"><span className="h-2 w-2 rounded-full bg-fuchsia-400" /> Maintenance</span>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
          {sensors.map((sensor) => {
            const styles = getStatusColor(sensor.status);
            return (
              <motion.div
                key={sensor.id}
                whileHover={{ scale: 1.03, y: -2 }}
                onClick={() => onSelectSlot(sensor)}
                className={`relative group p-3.5 rounded-xl border ${styles.bg} ${styles.border} text-left cursor-pointer transition-all duration-200 select-none shadow-sm`}
              >
                {/* Status Dot */}
                <div className="absolute top-3 right-3 flex items-center justify-center">
                  <span className={`h-2.5 w-2.5 rounded-full ${styles.dot}`} />
                </div>
                
                <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block">
                  {sensor.parkingSlot}
                </span>
                
                <h4 className="text-sm font-bold text-white font-mono mt-1">
                  {sensor.id}
                </h4>

                <p className="text-[10px] text-slate-400 mt-2 flex items-center gap-1 font-mono">
                  {sensor.floor || "L1"} • {sensor.zone || "Zone A"}
                </p>

                {/* Hover Tooltip overlay */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2.5 rounded-lg border border-slate-800 bg-slate-950/95 text-[10px] text-slate-400 shadow-2xl opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 transition-all z-35 space-y-1">
                  <div className="flex justify-between font-semibold text-slate-200 border-b border-slate-800 pb-1 mb-1">
                    <span>{sensor.id} Details</span>
                    <span className={styles.text}>{sensor.status}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Type:</span>
                    <span className="text-slate-300 font-medium">{sensor.sensorType || "Ultrasonic"}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Battery:</span>
                    <span className="flex items-center gap-1 text-slate-300 font-mono">
                      <Battery className="h-3 w-3 text-cyan-400" /> {sensor.batteryStatus}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Signal:</span>
                    <span className="flex items-center gap-1 text-slate-300 font-mono">
                      <Wifi className="h-3 w-3 text-cyan-400" /> {sensor.signalStrength}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Last Update:</span>
                    <span className="text-slate-300 font-mono">{sensor.lastUpdated}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
