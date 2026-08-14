"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CalendarClock, CarFront, CreditCard, MapPin, Phone, Receipt, ShieldCheck, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { VehicleRecord } from "@/components/vehicles/vehicle-table";

type VehicleDetailsDrawerProps = {
  vehicle: VehicleRecord | null;
  open: boolean;
  onClose: () => void;
};

export function VehicleDetailsDrawer({ vehicle, open, onClose }: VehicleDetailsDrawerProps) {
  if (!vehicle) return null;

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm" onClick={onClose} />
          <motion.aside initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 260, damping: 24 }} className="fixed right-0 top-0 z-50 h-full w-full max-w-md border-l border-slate-800 bg-slate-950/95 p-6 shadow-2xl">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.25em] text-slate-400">Vehicle details</p>
              <h3 className="mt-2 text-2xl font-semibold text-white">{vehicle.vehicleNumber}</h3>
            </div>

            <div className="mt-6 grid gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-sm text-slate-300">
              <DetailRow label="Owner" value={vehicle.ownerName} icon={<UserRound className="h-4 w-4 text-cyan-400" />} />
              <DetailRow label="Phone" value={vehicle.phoneNumber} icon={<Phone className="h-4 w-4 text-cyan-400" />} />
              <DetailRow label="Vehicle Type" value={vehicle.vehicleType} icon={<CarFront className="h-4 w-4 text-cyan-400" />} />
              <DetailRow label="Assigned Slot" value={vehicle.assignedSlot} icon={<MapPin className="h-4 w-4 text-cyan-400" />} />
              <DetailRow label="Entry Time" value={vehicle.entryTime} icon={<CalendarClock className="h-4 w-4 text-cyan-400" />} />
              <DetailRow label="Exit Time" value={vehicle.exitTime} icon={<CalendarClock className="h-4 w-4 text-cyan-400" />} />
              <DetailRow label="Parking Duration" value={vehicle.parkingDuration} icon={<ShieldCheck className="h-4 w-4 text-cyan-400" />} />
              <DetailRow label="Payment Amount" value={vehicle.paymentAmount} icon={<CreditCard className="h-4 w-4 text-cyan-400" />} />
              <DetailRow label="Payment Method" value={vehicle.paymentMethod} icon={<Receipt className="h-4 w-4 text-cyan-400" />} />
            </div>

            <div className="mt-6">
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">Parking history</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                {vehicle.parkingHistory.map((item) => (
                  <li key={item} className="rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 grid gap-3">
              <Button className="justify-start bg-cyan-500 text-slate-950 hover:bg-cyan-400">Edit vehicle</Button>
              <Button variant="outline" className="justify-start border-slate-800 bg-slate-900/70 text-slate-200 hover:bg-slate-800">Generate receipt</Button>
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
    <div className="flex items-center justify-between gap-3 border-b border-slate-800/70 pb-3 last:border-b-0 last:pb-0">
      <div className="flex items-center gap-2 text-slate-400">
        {icon}
        <span>{label}</span>
      </div>
      <span className="text-right font-medium text-slate-100">{value}</span>
    </div>
  );
}
