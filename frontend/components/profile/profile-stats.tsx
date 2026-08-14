"use client";

import { motion } from "framer-motion";
import { 
  Database, 
  Cpu, 
  Car, 
  DollarSign, 
  Percent, 
  Activity 
} from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatItem {
  label: string;
  value: string;
  change?: string;
  changeType?: "increase" | "decrease" | "neutral";
  icon: React.ComponentType<any>;
  colorClass: string;
  glowClass: string;
  progress?: number;
}

const statsData: StatItem[] = [
  {
    label: "Total Slots Managed",
    value: "142",
    change: "+12 this month",
    changeType: "increase",
    icon: Database,
    colorClass: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    glowClass: "group-hover:shadow-[0_0_20px_rgba(34,211,238,0.15)]",
  },
  {
    label: "Active Sensors",
    value: "138 / 142",
    change: "97.1% active rate",
    changeType: "neutral",
    icon: Cpu,
    colorClass: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    glowClass: "group-hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]",
    progress: 97.1,
  },
  {
    label: "Vehicles Processed Today",
    value: "1,240",
    change: "+18.2% vs yesterday",
    changeType: "increase",
    icon: Car,
    colorClass: "text-violet-400 bg-violet-500/10 border-violet-500/20",
    glowClass: "group-hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]",
  },
  {
    label: "Total Revenue",
    value: "$14,250.00",
    change: "+$2,410.50 weekly",
    changeType: "increase",
    icon: DollarSign,
    colorClass: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    glowClass: "group-hover:shadow-[0_0_20px_rgba(245,158,11,0.15)]",
  },
  {
    label: "Parking Occupancy %",
    value: "78%",
    change: "Peak at 14:00 (92%)",
    changeType: "neutral",
    icon: Percent,
    colorClass: "text-pink-400 bg-pink-500/10 border-pink-500/20",
    glowClass: "group-hover:shadow-[0_0_20px_rgba(236,72,153,0.15)]",
    progress: 78,
  },
  {
    label: "System Health %",
    value: "99.8%",
    change: "All nodes operational",
    changeType: "neutral",
    icon: Activity,
    colorClass: "text-teal-400 bg-teal-500/10 border-teal-500/20",
    glowClass: "group-hover:shadow-[0_0_20px_rgba(20,184,166,0.15)]",
    progress: 99.8,
  },
];

export function ProfileStats() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {statsData.map((stat, index) => {
        const IconComponent = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
            whileHover={{ y: -3 }}
            className="group relative"
          >
            <Card className={`relative overflow-hidden transition-all duration-300 border border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60 dark:backdrop-blur-md dark:hover:border-slate-700 ${stat.glowClass}`}>
              <div className="p-4 sm:p-5 flex flex-col justify-between h-full min-h-[140px]">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </span>
                  <div className={`p-2 rounded-lg border ${stat.colorClass}`}>
                    <IconComponent className="h-4.5 w-4.5" />
                  </div>
                </div>
                
                <div className="mt-1">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white font-mono">
                    {stat.value}
                  </h3>
                  
                  {stat.progress !== undefined ? (
                    <div className="mt-3 w-full">
                      <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div 
                          className={`h-full rounded-full ${
                            stat.progress > 90 ? "bg-emerald-500" : "bg-sky-500"
                          }`}
                          initial={{ width: 0 }}
                          animate={{ width: `${stat.progress}%` }}
                          transition={{ delay: 0.2 + index * 0.1, duration: 0.8 }}
                        />
                      </div>
                      <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 flex justify-between">
                        <span>Status</span>
                        <span>{stat.change}</span>
                      </p>
                    </div>
                  ) : (
                    <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                      {stat.changeType === "increase" && (
                        <span className="text-emerald-500 dark:text-emerald-400 font-medium mr-1">↑</span>
                      )}
                      {stat.changeType === "decrease" && (
                        <span className="text-rose-500 dark:text-rose-400 font-medium mr-1">↓</span>
                      )}
                      {stat.change}
                    </p>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
