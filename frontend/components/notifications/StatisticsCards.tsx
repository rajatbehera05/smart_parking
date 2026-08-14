"use client";

import * as React from "react";
import { Bell, BellOff, AlertTriangle, Wifi, Calendar, CreditCard } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface StatsCounters {
  total: number;
  unread: number;
  critical: number;
  sensor: number;
  reservation: number;
  payment: number;
}

interface StatisticsCardsProps {
  stats: StatsCounters;
  onFilterSelect?: (filterType: "all" | "unread" | "critical" | "sensor" | "reservation" | "payment") => void;
  activeFilter?: string;
}

export function StatisticsCards({ stats, onFilterSelect, activeFilter }: StatisticsCardsProps) {
  const cards = [
    {
      id: "all" as const,
      label: "Total Notifications",
      value: stats.total,
      icon: <Bell className="h-4.5 w-4.5" />,
      color: "from-blue-500/10 to-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
      accent: "bg-indigo-500",
    },
    {
      id: "unread" as const,
      label: "Unread Alerts",
      value: stats.unread,
      icon: <BellOff className="h-4.5 w-4.5" />,
      color: "from-amber-500/10 to-orange-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
      accent: "bg-amber-500",
    },
    {
      id: "critical" as const,
      label: "Critical Issues",
      value: stats.critical,
      icon: <AlertTriangle className="h-4.5 w-4.5 animate-pulse" />,
      color: "from-rose-500/10 to-red-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
      accent: "bg-rose-500",
    },
    {
      id: "sensor" as const,
      label: "Sensor Signals",
      value: stats.sensor,
      icon: <Wifi className="h-4.5 w-4.5" />,
      color: "from-cyan-500/10 to-sky-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
      accent: "bg-cyan-500",
    },
    {
      id: "reservation" as const,
      label: "Reservations",
      value: stats.reservation,
      icon: <Calendar className="h-4.5 w-4.5" />,
      color: "from-emerald-500/10 to-teal-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
      accent: "bg-emerald-500",
    },
    {
      id: "payment" as const,
      label: "Payments",
      value: stats.payment,
      icon: <CreditCard className="h-4.5 w-4.5" />,
      color: "from-purple-500/10 to-pink-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
      accent: "bg-purple-500",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 w-full">
      {cards.map((card, idx) => {
        const isActive = activeFilter === card.id;
        return (
          <motion.button
            type="button"
            key={card.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.04 }}
            onClick={() => onFilterSelect?.(card.id)}
            className={cn(
              "relative overflow-hidden rounded-2xl border bg-white/70 p-4 shadow-sm backdrop-blur-md transition-all duration-300 hover:shadow-md text-left flex flex-col justify-between min-h-[105px] w-full cursor-pointer focus:outline-none",
              isActive 
                ? "border-slate-400 ring-2 ring-indigo-500/20 dark:border-slate-600" 
                : "border-slate-200 dark:border-slate-800 dark:bg-slate-900/60",
              "dark:shadow-black/5"
            )}
          >
            {/* Accent strip */}
            <div className={cn("absolute top-0 left-0 right-0 h-1", card.accent)} />

            <div className="flex items-center justify-between gap-1.5 w-full">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 leading-tight">
                {card.label}
              </span>
              <div className={cn("p-1.5 rounded-lg border shrink-0", card.color)}>
                {card.icon}
              </div>
            </div>

            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight font-sans">
                {card.value}
              </span>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}

export default StatisticsCards;
