"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";

type AddVehicleModalProps = {
  open: boolean;
  onClose: () => void;
};

export function AddVehicleModal({ open, onClose }: AddVehicleModalProps) {
  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm dark:bg-slate-950/70">
        <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 10, opacity: 0 }} className="w-full max-w-xl rounded-[28px] border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.25em] text-slate-600 dark:text-slate-400">Add vehicle</p>
              <h3 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">Register new vehicle</h3>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="text-sm text-slate-700 dark:text-slate-300">
              <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-slate-600 dark:text-slate-500">Vehicle Number</span>
              <input className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200" placeholder="ABC-1024" />
            </label>
            <label className="text-sm text-slate-700 dark:text-slate-300">
              <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-slate-600 dark:text-slate-500">Owner Name</span>
              <input className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200" placeholder="A. Patel" />
            </label>
            <label className="text-sm text-slate-700 dark:text-slate-300">
              <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-slate-600 dark:text-slate-500">Phone Number</span>
              <input className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200" placeholder="+1 555 0200" />
            </label>
            <label className="text-sm text-slate-700 dark:text-slate-300">
              <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-slate-600 dark:text-slate-500">Vehicle Type</span>
              <select className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                <option>EV</option>
                <option>Sedan</option>
                <option>SUV</option>
                <option>Van</option>
              </select>
            </label>
            <label className="text-sm text-slate-700 dark:text-slate-300">
              <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-slate-600 dark:text-slate-500">Assign Parking Slot</span>
              <input className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200" placeholder="A2" />
            </label>
            <label className="text-sm text-slate-700 dark:text-slate-300">
              <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-slate-600 dark:text-slate-500">Entry Time</span>
              <input className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200" placeholder="08:45" />
            </label>
          </div>

          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <Button variant="outline" className="border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-slate-800" onClick={onClose}>Cancel</Button>
            <Button className="bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400">Save</Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
