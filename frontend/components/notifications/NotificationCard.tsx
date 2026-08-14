"use client";

import * as React from "react";
import { CategoryBadge, CategoryType } from "./CategoryBadge";
import { PriorityBadge, PriorityLevel } from "./PriorityBadge";
import { Cpu, MapPin, Car, Calendar, CreditCard, Wifi, Shield, User, Check } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  category: CategoryType;
  priority: PriorityLevel;
  timestamp: string;
  read: boolean;
  sourceModule: string;
  relatedUser?: string;
  relatedVehicle?: string;
  relatedParkingSlot?: string;
}

interface NotificationCardProps {
  notification: NotificationItem;
  onClick: () => void;
  onMarkRead: (id: string, e: React.MouseEvent) => void;
}

export function NotificationCard({
  notification,
  onClick,
  onMarkRead,
}: NotificationCardProps) {
  const getCategoryIcon = (cat: CategoryType) => {
    switch (cat) {
      case "system":
        return <Cpu className="h-4 w-4" />;
      case "parking":
        return <MapPin className="h-4 w-4" />;
      case "vehicle":
        return <Car className="h-4 w-4" />;
      case "reservation":
        return <Calendar className="h-4 w-4" />;
      case "payment":
        return <CreditCard className="h-4 w-4" />;
      case "sensor":
        return <Wifi className="h-4 w-4" />;
      case "security":
        return <Shield className="h-4 w-4" />;
      case "user":
        return <User className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (cat: CategoryType) => {
    switch (cat) {
      case "system": return "bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400";
      case "parking": return "bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400";
      case "vehicle": return "bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400";
      case "reservation": return "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400";
      case "payment": return "bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400";
      case "sensor": return "bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400";
      case "security": return "bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400";
      case "user": return "bg-slate-500/10 text-slate-600 dark:bg-slate-500/20 dark:text-slate-400";
    }
  };

  return (
    <motion.div
      layout
      whileHover={{ y: -1 }}
      className={cn(
        "relative w-full rounded-2xl border p-4 shadow-xs backdrop-blur-md transition-all duration-300 flex items-start gap-4 cursor-pointer hover:shadow-md",
        notification.read
          ? "border-slate-200 bg-white/60 text-slate-700 dark:border-slate-800/60 dark:bg-slate-900/40"
          : "border-indigo-100 bg-white shadow-indigo-500/5 text-slate-800 dark:border-slate-800 dark:bg-slate-900/80",
        "dark:shadow-black/5"
      )}
      onClick={onClick}
    >
      {/* Category Icon Badge */}
      <div className={cn("p-2.5 rounded-xl border shrink-0 mt-0.5 border-transparent", getCategoryColor(notification.category))}>
        {getCategoryIcon(notification.category)}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
          {/* Title */}
          <h4 className={cn(
            "text-sm font-bold truncate pr-6",
            notification.read ? "text-slate-700 dark:text-slate-300 font-semibold" : "text-slate-950 dark:text-slate-50 font-bold"
          )}>
            {notification.title}
          </h4>

          {/* Timestamp */}
          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
            {notification.timestamp}
          </span>
        </div>

        {/* Short Description */}
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal line-clamp-2">
          {notification.description}
        </p>

        {/* Badges footer */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <CategoryBadge category={notification.category} />
          <PriorityBadge priority={notification.priority} />
          
          {/* Related Items mini-capsules if available */}
          {notification.relatedParkingSlot && (
            <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 bg-slate-100 dark:bg-slate-950 text-slate-500 dark:text-slate-400 rounded-md">
              Slot: {notification.relatedParkingSlot}
            </span>
          )}
          {notification.relatedVehicle && (
            <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 bg-slate-100 dark:bg-slate-950 text-slate-500 dark:text-slate-400 rounded-md">
              Plate: {notification.relatedVehicle}
            </span>
          )}
        </div>
      </div>

      {/* Action Button & Unread marker overlay */}
      <div className="absolute right-4 top-4 flex items-center gap-2">
        {!notification.read && (
          <>
            {/* Glowing marker dot */}
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600 dark:bg-indigo-500"></span>
            </span>

            {/* Quick check mark read */}
            <button
              type="button"
              title="Mark as read"
              onClick={(e) => onMarkRead(notification.id, e)}
              className="p-1 rounded-md text-slate-300 hover:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-950 transition-colors shrink-0 group/btn border border-transparent hover:border-slate-100 dark:hover:border-slate-800"
            >
              <Check className="h-3 w-3" />
            </button>
          </>
        )}
      </div>

    </motion.div>
  );
}

export default NotificationCard;
