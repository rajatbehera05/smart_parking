"use client";

import { motion } from "framer-motion";
import { CarFront, Clock3, MapPin } from "lucide-react";
import { StatusBadge } from "@/components/parking/status-badge";

export type ParkingSlot = {
  id: string;
  zone: string;
  floor: string;
  sensorId: string;
  status: "Available" | "Occupied" | "Reserved" | "Maintenance";
  vehicleNumber?: string;
  entryTime?: string;
  reservationStatus?: string;
  lastUpdated: string;
  vehicleType?: string;
  vehicleTypeAllowed?: string;
  customerName?: string;
  notes?: string;
};

type ParkingCardProps = {
  slot: ParkingSlot;
  selected?: boolean;
  onSelect: (slot: ParkingSlot) => void;
};

export function ParkingCard({ slot, selected = false, onSelect }: ParkingCardProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(slot)}
      className={`w-full rounded-2xl border p-4 text-left transition-all ${selected
          ? "border-indigo-500 bg-indigo-50 shadow-[0_0_15px_rgba(79,70,229,0.15)] dark:border-indigo-500 dark:bg-indigo-500/10 dark:shadow-[0_0_15px_rgba(79,70,229,0.15)]"
          : "border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60 dark:text-white dark:hover:border-slate-700 dark:hover:bg-slate-900/90"
        }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-base font-semibold tracking-wide">{slot.id}</p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {slot.floor} • {slot.zone}
          </p>
        </div>
        <StatusBadge status={selected ? "Selected" : slot.status} />
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-950/40 p-2 rounded-lg">
          <CarFront className="h-4 w-4 text-indigo-600 dark:text-cyan-400 shrink-0" />
          <div className="overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="text-slate-600 dark:text-slate-500 font-medium">Type: </span>
            <span className="text-slate-800 dark:text-slate-300 font-semibold">{slot.vehicleTypeAllowed ?? slot.vehicleType ?? "Any"}</span>
          </div>
        </div>

        {slot.status === "Occupied" && slot.vehicleNumber && (
          <p className="text-xs text-rose-500 dark:text-rose-400 font-semibold pl-1">
            Active: {slot.vehicleNumber}
          </p>
        )}
        {slot.status === "Reserved" && slot.vehicleNumber && (
          <p className="text-xs text-amber-500 dark:text-amber-400 font-semibold pl-1">
            Booked: {slot.vehicleNumber}
          </p>
        )}
        {slot.status === "Available" && (
          <p className="text-xs text-emerald-500 dark:text-emerald-400 pl-1 font-medium">Vacant</p>
        )}
        {slot.status === "Maintenance" && (
          <p className="text-xs text-slate-500 dark:text-slate-500 pl-1 italic">Service Mode</p>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-200 dark:border-slate-800/60 pt-2.5 text-[11px] text-slate-500 dark:text-slate-500">
        <span className="inline-flex items-center gap-1">
          <Clock3 className="h-3 w-3" /> {slot.lastUpdated}
        </span>
        <span className="inline-flex items-center gap-1 font-mono">
          Sensor: {slot.sensorId}
        </span>
      </div>
    </motion.button>
  );
}
