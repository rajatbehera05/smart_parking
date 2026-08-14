"use client";

import { SensorRecord } from "@/components/sensors/sensor-card";
import { SensorStatusBadge } from "@/components/sensors/sensor-status-badge";
import { Button } from "@/components/ui/button";
import { Battery, Wifi, MoreVertical, RefreshCw, Sliders, Info, Trash2 } from "lucide-react";

interface SensorTableProps {
  sensors: SensorRecord[];
  onSelect: (sensor: SensorRecord) => void;
  onRestart: (id: string) => void;
  onCalibrate: (id: string) => void;
  onRemove: (id: string) => void;
}

export function SensorTable({ sensors, onSelect, onRestart, onCalibrate, onRemove }: SensorTableProps) {
  
  const getBatteryIconColor = (level: number) => {
    if (level < 25) return "text-rose-500";
    if (level < 60) return "text-amber-500";
    return "text-emerald-500";
  };

  const getSignalStrengthColor = (strength: string) => {
    const val = parseInt(strength);
    if (isNaN(val)) return "text-slate-500";
    if (val < 50) return "text-rose-500";
    if (val < 75) return "text-amber-500";
    return "text-cyan-400";
  };

  if (sensors.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/20 dark:backdrop-blur-md">
        <Info className="h-10 w-10 text-slate-400 dark:text-slate-500 mb-3" />
        <h4 className="text-md font-semibold text-slate-900 dark:text-white">No sensors found</h4>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Try adjusting your filters or search criteria.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:backdrop-blur-md">
      <table className="w-full text-left text-xs text-slate-700 dark:text-slate-400 border-collapse min-w-[800px]">
        <thead className="bg-slate-100 text-[10px] font-semibold uppercase tracking-wider text-slate-700 border-b border-slate-200 dark:bg-slate-900/80 dark:text-slate-300 dark:border-slate-800/85">
          <tr>
            <th className="p-3.5 pl-5">Sensor ID</th>
            <th className="p-3.5">Slot Number</th>
            <th className="p-3.5">Sensor Type</th>
            <th className="p-3.5">Floor / Zone</th>
            <th className="p-3.5">Status</th>
            <th className="p-3.5">Battery</th>
            <th className="p-3.5">Signal</th>
            <th className="p-3.5">Last Updated</th>
            <th className="p-3.5 pr-5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-800/50">
          {sensors.map((sensor) => {
            const batteryVal = parseInt(sensor.batteryStatus || "0");
            
            return (
              <tr key={sensor.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors group">
                {/* ID */}
                <td className="p-3.5 pl-5 font-semibold text-slate-900 dark:text-white font-mono">{sensor.id}</td>
                
                {/* Slot Number */}
                <td className="p-3.5 font-medium text-slate-700 dark:text-slate-200">{sensor.parkingSlot}</td>
                
                {/* Sensor Type */}
                <td className="p-3.5">
                  <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-700 border border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700/50">
                    {sensor.sensorType || "Ultrasonic"}
                  </span>
                </td>
                
                {/* Floor / Zone */}
                <td className="p-3.5">
                  <span className="font-medium text-slate-700 dark:text-slate-300">{sensor.floor || "Floor 1"}</span>
                  <span className="text-slate-500 dark:text-slate-500 mx-1">•</span>
                  <span className="text-slate-400">{sensor.zone || "Zone A"}</span>
                </td>

                {/* Status */}
                <td className="p-3.5">
                  <SensorStatusBadge status={sensor.status} source={sensor.source} className="py-0.5" />
                </td>

                {/* Battery */}
                <td className="p-3.5">
                  <div className="flex items-center gap-1.5">
                    <Battery className={`h-4 w-4 ${getBatteryIconColor(batteryVal)}`} />
                    <span className="font-semibold text-slate-200 font-mono">{sensor.batteryStatus || "N/A"}</span>
                  </div>
                </td>

                {/* Signal Strength */}
                <td className="p-3.5">
                  <div className="flex items-center gap-1.5">
                    <Wifi className={`h-4 w-4 ${getSignalStrengthColor(sensor.signalStrength)}`} />
                    <span className="font-semibold text-slate-200 font-mono">{sensor.signalStrength}</span>
                  </div>
                </td>

                {/* Last Updated */}
                <td className="p-3.5 text-slate-400 font-mono">{sensor.lastUpdated}</td>

                {/* Actions */}
                <td className="p-3.5 pr-5 text-right">
                  <div className="flex items-center justify-end gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                    <Button
                      onClick={() => onSelect(sensor)}
                      variant="ghost"
                      size="icon-sm"
                      title="Details"
                      className="text-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-300 rounded-lg border border-transparent hover:border-cyan-500/20"
                    >
                      <Info className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      onClick={() => onRestart(sensor.id)}
                      variant="ghost"
                      size="icon-sm"
                      title="Restart"
                      className="text-violet-400 hover:bg-violet-500/10 hover:text-violet-300 rounded-lg border border-transparent hover:border-violet-500/20"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      onClick={() => onCalibrate(sensor.id)}
                      variant="ghost"
                      size="icon-sm"
                      title="Calibrate"
                      className="text-amber-400 hover:bg-amber-500/10 hover:text-amber-300 rounded-lg border border-transparent hover:border-amber-500/20"
                    >
                      <Sliders className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      onClick={() => onRemove(sensor.id)}
                      variant="ghost"
                      size="icon-sm"
                      title="Remove"
                      className="text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 rounded-lg border border-transparent hover:border-rose-500/20"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
