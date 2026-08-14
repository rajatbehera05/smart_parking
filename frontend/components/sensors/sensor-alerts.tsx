"use client";

import { motion } from "framer-motion";
import { 
  AlertTriangle, 
  Battery, 
  WifiOff, 
  Settings, 
  Radio, 
  Info, 
  Activity, 
  CheckCircle2, 
  ArrowRightLeft 
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

interface AlertItem {
  id: string;
  type: "battery" | "offline" | "signal" | "comm" | "calibrate";
  title: string;
  description: string;
  time: string;
  severity: "critical" | "warning";
}

interface ActivityItem {
  id: string;
  sensorId: string;
  slot: string;
  event: string;
  time: string;
  icon: React.ComponentType<any>;
  color: string;
}

const mockAlerts: AlertItem[] = [
  {
    id: "a1",
    type: "battery",
    title: "Low Battery Level",
    description: "Sensor SNR-004 reports 21% battery capacity. Recommending cell replacement.",
    time: "5 minutes ago",
    severity: "warning",
  },
  {
    id: "a2",
    type: "offline",
    title: "Sensor Offline Alert",
    description: "SNR-004 connection ping failed for 3 consecutive heartbeat intervals.",
    time: "12 minutes ago",
    severity: "critical",
  },
  {
    id: "a3",
    type: "signal",
    title: "Weak Signal Strength",
    description: "Sensor SNR-006 experiencing high WiFi packet loss (Signal: 56%).",
    time: "45 minutes ago",
    severity: "warning",
  },
  {
    id: "a4",
    type: "comm",
    title: "Communication Sync Error",
    description: "SNR-003 reports partial frame corruption during occupancy state transition.",
    time: "2 hours ago",
    severity: "critical",
  },
  {
    id: "a5",
    type: "calibrate",
    title: "Calibration Drift Required",
    description: "Sensor SNR-006 shows drift in ultrasonic range-finder threshold configuration.",
    time: "1 day ago",
    severity: "warning",
  },
];

const mockActivities: ActivityItem[] = [
  {
    id: "c1",
    sensorId: "SNR-001",
    slot: "Slot A1",
    event: "Occupancy status changed to occupied",
    time: "2 seconds ago",
    icon: ArrowRightLeft,
    color: "text-rose-400 border-rose-500/20 bg-rose-500/10",
  },
  {
    id: "c2",
    sensorId: "SNR-002",
    slot: "Slot A2",
    event: "Calibration verification completed",
    time: "5 seconds ago",
    icon: CheckCircle2,
    color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/10",
  },
  {
    id: "c3",
    sensorId: "SNR-005",
    slot: "Slot D5",
    event: "Firmware download initialized (v1.4.3)",
    time: "11 seconds ago",
    icon: Activity,
    color: "text-cyan-400 border-cyan-500/20 bg-cyan-500/10",
  },
  {
    id: "c4",
    sensorId: "SNR-003",
    slot: "Slot B3",
    event: "Sensor ping response delay alert triggered",
    time: "18 seconds ago",
    icon: AlertTriangle,
    color: "text-amber-400 border-amber-500/20 bg-amber-500/10",
  },
  {
    id: "c5",
    sensorId: "SNR-001",
    slot: "Slot A1",
    event: "Sensor initialization succeeded",
    time: "1 hour ago",
    icon: CheckCircle2,
    color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/10",
  },
];

export function SensorAlerts() {
  
  const getAlertIcon = (type: AlertItem["type"]) => {
    switch (type) {
      case "battery":
        return Battery;
      case "offline":
        return WifiOff;
      case "calibrate":
        return Settings;
      default:
        return AlertTriangle;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* 1. Alerts Panel */}
      <Card className="border border-slate-800 bg-slate-900/60 backdrop-blur-md rounded-2xl">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-rose-400" />
            Alerts & Diagnostics
          </CardTitle>
          <CardDescription className="text-slate-400">
            Active warnings, calibration drifts, and system faults detected.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-3">
          {mockAlerts.map((alert, index) => {
            const Icon = getAlertIcon(alert.type);
            const isCritical = alert.severity === "critical";

            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className={`flex items-start gap-3 p-3.5 rounded-xl border ${
                  isCritical 
                    ? "bg-rose-500/10 border-rose-500/20 text-rose-400" 
                    : "bg-amber-500/10 border-amber-500/20 text-amber-400"
                }`}
              >
                <div className="p-1.5 rounded-lg bg-slate-950/40 mt-0.5">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center gap-2">
                    <h4 className="text-sm font-semibold text-white">{alert.title}</h4>
                    <span className="text-[10px] text-slate-500 font-mono whitespace-nowrap">{alert.time}</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{alert.description}</p>
                </div>
              </motion.div>
            );
          })}
        </CardContent>
      </Card>

      {/* 2. Recent Activity Feed */}
      <Card className="border border-slate-800 bg-slate-900/60 backdrop-blur-md rounded-2xl">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
            <Radio className="h-5 w-5 text-cyan-400" />
            Live Activity Feed
          </CardTitle>
          <CardDescription className="text-slate-400">
            Realtime heartbeat event logs and state modifications.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="relative border-l border-slate-800 ml-3 pl-5 space-y-5.5 py-1">
            {mockActivities.map((act, index) => {
              const Icon = act.icon;
              return (
                <motion.div
                  key={act.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  className="relative"
                >
                  {/* Circle dot icon */}
                  <div className={`absolute -left-[33px] top-1 p-1 rounded-full border bg-slate-900 ${act.color} flex items-center justify-center`}>
                    <Icon className="h-3 w-3" />
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-white font-mono">
                        {act.sensorId} <span className="text-slate-400 font-sans font-normal">({act.slot})</span>
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono whitespace-nowrap">{act.time}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                      {act.event}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>
      
    </div>
  );
}
