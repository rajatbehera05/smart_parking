"use client";

import * as React from "react";
import { Cpu, MapPin, Car, Calendar, CreditCard, Wifi, Shield, User } from "lucide-react";
import { cn } from "@/lib/utils";

export type CategoryType = "system" | "parking" | "vehicle" | "reservation" | "payment" | "sensor" | "security" | "user";

interface CategoryBadgeProps {
  category: CategoryType;
  className?: string;
}

export function CategoryBadge({ category, className }: CategoryBadgeProps) {
  const getMeta = (type: CategoryType) => {
    switch (type) {
      case "system":
        return {
          label: "System",
          icon: <Cpu className="h-3 w-3" />,
          styles: "bg-blue-500/10 text-blue-600 border-blue-500/20 dark:bg-blue-500/20 dark:text-blue-400",
        };
      case "parking":
        return {
          label: "Parking",
          icon: <MapPin className="h-3 w-3" />,
          styles: "bg-indigo-500/10 text-indigo-600 border-indigo-500/20 dark:bg-indigo-500/20 dark:text-indigo-400",
        };
      case "vehicle":
        return {
          label: "Vehicle",
          icon: <Car className="h-3 w-3" />,
          styles: "bg-purple-500/10 text-purple-600 border-purple-500/20 dark:bg-purple-500/20 dark:text-purple-400",
        };
      case "reservation":
        return {
          label: "Reservation",
          icon: <Calendar className="h-3 w-3" />,
          styles: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-400",
        };
      case "payment":
        return {
          label: "Payment",
          icon: <CreditCard className="h-3 w-3" />,
          styles: "bg-amber-500/10 text-amber-600 border-amber-500/20 dark:bg-amber-500/20 dark:text-amber-400",
        };
      case "sensor":
        return {
          label: "Sensor",
          icon: <Wifi className="h-3 w-3" />,
          styles: "bg-cyan-500/10 text-cyan-600 border-cyan-500/20 dark:bg-cyan-500/20 dark:text-cyan-400",
        };
      case "security":
        return {
          label: "Security",
          icon: <Shield className="h-3 w-3" />,
          styles: "bg-rose-500/10 text-rose-600 border-rose-500/20 dark:bg-rose-500/20 dark:text-rose-400",
        };
      case "user":
        return {
          label: "User",
          icon: <User className="h-3 w-3" />,
          styles: "bg-slate-500/10 text-slate-600 border-slate-500/20 dark:bg-slate-500/20 dark:text-slate-400",
        };
    }
  };

  const meta = getMeta(category);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase border",
        meta.styles,
        className
      )}
    >
      {meta.icon}
      <span>{meta.label}</span>
    </span>
  );
}

export default CategoryBadge;
