"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CalendarClock, CarFront, Layers3, MapPin, Radio, ShieldCheck, Wrench, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type ParkingSlot } from "@/components/parking/parking-card";
import { StatusBadge } from "@/components/parking/status-badge";

type SlotDetailsDrawerProps = {
  slot: ParkingSlot | null;
  open: boolean;
  onClose: () => void;
};

export function SlotDetailsDrawer({ slot, open, onClose }: SlotDetailsDrawerProps) {
  if (!slot) return null;

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="fixed right-0 top-0 z-50 h-full w-full max-w-md border-l border-slate-800 bg-[#0c1220] p-6 shadow-2xl overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-800/80 pb-4">
              <div>
                <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-cyan-400">Slot Details</p>
                <h3 className="mt-1 text-2xl font-bold text-white font-mono">{slot.id}</h3>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={slot.status} />
                <button
                  onClick={onClose}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-6 grid gap-3 rounded-2xl border border-slate-800/80 bg-[#080d1a] p-4 text-sm">
              <DetailRow label="Zone" value={slot.zone} icon={<MapPin className="h-4 w-4 text-cyan-400" />} />
              <DetailRow label="Floor" value={slot.floor} icon={<Layers3 className="h-4 w-4 text-cyan-400" />} />
              <DetailRow label="Sensor Node" value={slot.sensorId} icon={<Radio className="h-4 w-4 text-cyan-400" />} />
              <DetailRow label="Operational Status" value={slot.status} icon={<ShieldCheck className="h-4 w-4 text-cyan-400" />} />
              <DetailRow label="Vehicle Assigned" value={slot.vehicleNumber ?? "None"} icon={<CarFront className="h-4 w-4 text-cyan-400" />} />
              <DetailRow label="Check-In Time" value={slot.entryTime ?? "—"} icon={<CalendarClock className="h-4 w-4 text-cyan-400" />} />
              <DetailRow label="Vehicle Category" value={slot.vehicleType ?? "Standard"} icon={<CarFront className="h-4 w-4 text-cyan-400" />} />
              <DetailRow label="Last Sync" value={slot.lastUpdated} icon={<Wrench className="h-4 w-4 text-cyan-400" />} />
            </div>

            <div className="mt-6 space-y-3">
              <Button
                variant="outline"
                className="w-full justify-center border-slate-800 bg-[#080d1a] text-slate-200 hover:bg-slate-800 text-xs"
                onClick={onClose}
              >
                Close Details
              </Button>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}

type DetailRowProps = {
  label: string;
  value: string;
  icon: React.ReactNode;
};

function DetailRow({ label, value, icon }: DetailRowProps) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-slate-800/70 pb-3 last:border-b-0 last:pb-0 font-mono text-xs">
      <div className="flex items-center gap-2 text-slate-400">
        {icon}
        <span>{label}</span>
      </div>
      <span className="text-right font-medium text-slate-100">{value}</span>
    </div>
  );
}

export default SlotDetailsDrawer;
