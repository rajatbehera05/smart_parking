"use client";

import * as React from "react";
import {
  Car,
  CalendarCheck,
  CalendarX,
  CheckCircle2,
  XCircle,
  Link2,
  Link2Off,
  Disc,
  LogIn,
  LogOut,
  UserPlus,
  UserCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type ActivityType =
  | "vehicle_entered"
  | "vehicle_exited"
  | "reservation_created"
  | "reservation_cancelled"
  | "payment_successful"
  | "payment_failed"
  | "sensor_connected"
  | "sensor_offline"
  | "slot_occupied"
  | "slot_released"
  | "user_login"
  | "user_logout"
  | "user_created"
  | "user_updated";

export interface ActivityItem {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  timestamp: string;
}

interface ActivityTimelineProps {
  activities: ActivityItem[];
}

export function ActivityTimeline({ activities }: ActivityTimelineProps) {
  const getIconMeta = (type: ActivityType) => {
    switch (type) {
      case "vehicle_entered":
        return {
          icon: <Car className="h-3.5 w-3.5" />,
          color: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border-emerald-500/20",
        };
      case "vehicle_exited":
        return {
          icon: <Car className="h-3.5 w-3.5" />,
          color: "bg-slate-500/10 text-slate-600 dark:bg-slate-500/20 dark:text-slate-400 border-slate-500/20",
        };
      case "reservation_created":
        return {
          icon: <CalendarCheck className="h-3.5 w-3.5" />,
          color: "bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 border-indigo-500/20",
        };
      case "reservation_cancelled":
        return {
          icon: <CalendarX className="h-3.5 w-3.5" />,
          color: "bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400 border-rose-500/20",
        };
      case "payment_successful":
        return {
          icon: <CheckCircle2 className="h-3.5 w-3.5" />,
          color: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border-emerald-500/20",
        };
      case "payment_failed":
        return {
          icon: <XCircle className="h-3.5 w-3.5" />,
          color: "bg-red-500/10 text-red-600 dark:bg-red-500/20 dark:text-red-400 border-red-500/20",
        };
      case "sensor_connected":
        return {
          icon: <Link2 className="h-3.5 w-3.5" />,
          color: "bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400 border-cyan-500/20",
        };
      case "sensor_offline":
        return {
          icon: <Link2Off className="h-3.5 w-3.5" />,
          color: "bg-red-500/10 text-red-600 dark:bg-red-500/20 dark:text-red-400 border-red-500/20",
        };
      case "slot_occupied":
        return {
          icon: <Disc className="h-3.5 w-3.5" />,
          color: "bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400 border-purple-500/20",
        };
      case "slot_released":
        return {
          icon: <Disc className="h-3.5 w-3.5" />,
          color: "bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 border-blue-500/20",
        };
      case "user_login":
        return {
          icon: <LogIn className="h-3.5 w-3.5" />,
          color: "bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 border-blue-500/20",
        };
      case "user_logout":
        return {
          icon: <LogOut className="h-3.5 w-3.5" />,
          color: "bg-slate-500/10 text-slate-600 dark:bg-slate-500/20 dark:text-slate-400 border-slate-500/20",
        };
      case "user_created":
        return {
          icon: <UserPlus className="h-3.5 w-3.5" />,
          color: "bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 border-indigo-500/20",
        };
      case "user_updated":
        return {
          icon: <UserCheck className="h-3.5 w-3.5" />,
          color: "bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 border-amber-500/20",
        };
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white/70 p-6 shadow-sm backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/60 dark:shadow-black/10">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            Activity Stream
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Real-time telemetry event stream from sensors and terminals
          </p>
        </div>
      </div>

      <div className="relative pl-6 space-y-5">
        {/* Timeline track line */}
        <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-slate-100 dark:bg-slate-800" />

        {activities.slice(0, 15).map((act, idx) => {
          const meta = getIconMeta(act.type);
          return (
            <motion.div
              key={act.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
              className="relative flex flex-col group"
            >
              {/* Marker Icon */}
              <div className={cn(
                "absolute -left-[27px] top-0.5 flex h-6 w-6 items-center justify-center rounded-full border bg-white dark:bg-slate-900 shadow-sm transition-transform group-hover:scale-105 duration-300",
                meta.color
              )}>
                {meta.icon}
              </div>

              {/* Text detail */}
              <div className="space-y-0.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {act.title}
                  </span>
                  <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 font-mono shrink-0 pt-0.5">
                    {act.timestamp}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                  {act.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default ActivityTimeline;
