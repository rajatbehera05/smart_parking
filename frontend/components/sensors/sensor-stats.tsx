"use client";

import { Card } from "@/components/ui/card";
import { Cpu, CheckCircle2, AlertTriangle, Battery, RefreshCw, XCircle } from "lucide-react";
import { motion } from "framer-motion";

interface SensorStatsProps {
  total: number;
  active: number;
  offline: number;
  faulty: number;
  batteryAvg: number;
  lastSync: string;
}

export function SensorStats({ total, active, offline, faulty, batteryAvg, lastSync }: SensorStatsProps) {
  const cards = [
    {
      label: "Total Sensors",
      value: total,
      sub: "Nodes configured",
      icon: Cpu,
      color: "text-cyan-400 border-cyan-500/20 bg-cyan-500/10",
      glow: "hover:shadow-[0_0_15px_rgba(34,211,238,0.1)]",
    },
    {
      label: "Active Sensors",
      value: active,
      sub: `${((active / (total || 1)) * 100).toFixed(1)}% operational`,
      icon: CheckCircle2,
      color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/10",
      glow: "hover:shadow-[0_0_15px_rgba(16,185,129,0.1)]",
    },
    {
      label: "Offline Sensors",
      value: offline,
      sub: "Connection failed",
      icon: XCircle,
      color: "text-rose-400 border-rose-500/20 bg-rose-500/10",
      glow: "hover:shadow-[0_0_15px_rgba(244,63,94,0.1)]",
    },
    {
      label: "Faulty Sensors",
      value: faulty,
      sub: "Calibration required",
      icon: AlertTriangle,
      color: "text-amber-400 border-amber-500/20 bg-amber-500/10",
      glow: "hover:shadow-[0_0_15px_rgba(245,158,11,0.1)]",
    },
    {
      label: "Battery Average",
      value: `${batteryAvg}%`,
      sub: "Across battery nodes",
      icon: Battery,
      color: "text-violet-400 border-violet-500/20 bg-violet-500/10",
      glow: "hover:shadow-[0_0_15px_rgba(139,92,246,0.1)]",
    },
    {
      label: "Last Sync Time",
      value: lastSync,
      sub: "Live updating feed",
      icon: RefreshCw,
      color: "text-pink-400 border-pink-500/20 bg-pink-500/10",
      glow: "hover:shadow-[0_0_15px_rgba(236,72,153,0.1)]",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.04, duration: 0.3 }}
            whileHover={{ y: -2 }}
          >
            <Card className={`relative overflow-hidden transition-all duration-300 border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:backdrop-blur-md dark:hover:border-slate-700 ${card.glow}`}>
              <div className="p-4 flex flex-col justify-between h-full min-h-[110px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {card.label}
                  </span>
                  <div className={`p-1.5 rounded-lg border ${card.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-mono">
                    {card.value}
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-1">{card.sub}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
