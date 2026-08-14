"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

type ReservationModalProps = {
  open: boolean;
  onClose: () => void;
};

export function ReservationModal({ open, onClose }: ReservationModalProps) {
  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm" onClick={onClose} />
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.98 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="w-full max-w-2xl rounded-[28px] border border-slate-800 bg-slate-950/95 p-6 shadow-[0_20px_80px_rgba(2,6,23,0.45)]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-400">Create Reservation</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">New booking</h3>
                </div>
                <button type="button" onClick={onClose} className="rounded-full p-2 text-slate-400 hover:bg-slate-800 hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <label className="text-sm text-slate-300">
                  <span className="mb-2 block">Customer Name</span>
                  <input className="w-full rounded-2xl border border-slate-800 bg-slate-900/70 px-3 py-2 outline-none ring-0" placeholder="Alicia Patel" />
                </label>
                <label className="text-sm text-slate-300">
                  <span className="mb-2 block">Phone Number</span>
                  <input className="w-full rounded-2xl border border-slate-800 bg-slate-900/70 px-3 py-2 outline-none ring-0" placeholder="+1 555 0123" />
                </label>
                <label className="text-sm text-slate-300">
                  <span className="mb-2 block">Email</span>
                  <input className="w-full rounded-2xl border border-slate-800 bg-slate-900/70 px-3 py-2 outline-none ring-0" placeholder="customer@example.com" />
                </label>
                <label className="text-sm text-slate-300">
                  <span className="mb-2 block">Vehicle Number</span>
                  <input className="w-full rounded-2xl border border-slate-800 bg-slate-900/70 px-3 py-2 outline-none ring-0" placeholder="ABC-1024" />
                </label>
                <label className="text-sm text-slate-300">
                  <span className="mb-2 block">Vehicle Type</span>
                  <input className="w-full rounded-2xl border border-slate-800 bg-slate-900/70 px-3 py-2 outline-none ring-0" placeholder="EV" />
                </label>
                <label className="text-sm text-slate-300">
                  <span className="mb-2 block">Parking Zone</span>
                  <select className="w-full rounded-2xl border border-slate-800 bg-slate-900/70 px-3 py-2 outline-none ring-0">
                    <option>North Deck</option>
                    <option>South Deck</option>
                    <option>Executive Floor</option>
                    <option>West Lot</option>
                  </select>
                </label>
                <label className="text-sm text-slate-300">
                  <span className="mb-2 block">Parking Slot</span>
                  <input className="w-full rounded-2xl border border-slate-800 bg-slate-900/70 px-3 py-2 outline-none ring-0" placeholder="A-12" />
                </label>
                <label className="text-sm text-slate-300">
                  <span className="mb-2 block">Reservation Date</span>
                  <input type="date" className="w-full rounded-2xl border border-slate-800 bg-slate-900/70 px-3 py-2 outline-none ring-0" />
                </label>
                <label className="text-sm text-slate-300">
                  <span className="mb-2 block">Arrival Time</span>
                  <input type="time" className="w-full rounded-2xl border border-slate-800 bg-slate-900/70 px-3 py-2 outline-none ring-0" />
                </label>
                <label className="text-sm text-slate-300">
                  <span className="mb-2 block">Expected Duration</span>
                  <input className="w-full rounded-2xl border border-slate-800 bg-slate-900/70 px-3 py-2 outline-none ring-0" placeholder="4h" />
                </label>
                <label className="text-sm text-slate-300 md:col-span-2">
                  <span className="mb-2 block">Special Notes</span>
                  <textarea rows={3} className="w-full rounded-2xl border border-slate-800 bg-slate-900/70 px-3 py-2 outline-none ring-0" placeholder="Any special access requests..." />
                </label>
              </div>

              <div className="mt-8 flex flex-wrap justify-end gap-3">
                <Button variant="outline" className="border-slate-800 bg-slate-950/60 text-slate-200 hover:bg-slate-800" onClick={onClose}>Cancel</Button>
                <Button className="bg-cyan-500 text-slate-950 hover:bg-cyan-400">Reserve</Button>
              </div>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
