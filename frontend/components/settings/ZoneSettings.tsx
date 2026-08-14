"use client";

import { motion } from "framer-motion";
import { Plus, Trash2, PencilLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SettingsCard } from "./SettingsCard";
import { zones } from "./mock-data";

export function ZoneSettings() {
  return (
    <SettingsCard title="Parking Zones" description="Manage parking zones and capacity status in a structured table.">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-slate-400">Professional zone overview for operations teams.</div>
        <Button className="bg-cyan-500 text-slate-950 hover:bg-cyan-400">
          <Plus className="mr-2 h-4 w-4" /> Add Zone
        </Button>
      </div>
      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/70">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-slate-300">
            <thead className="border-b border-slate-800 bg-slate-900/80 text-xs uppercase tracking-[0.2em] text-slate-400">
              <tr>
                <th className="px-4 py-3">Zone Name</th>
                <th className="px-4 py-3">Total Slots</th>
                <th className="px-4 py-3">Available Slots</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {zones.map((zone, index) => (
                <motion.tr key={zone.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }} className="border-b border-slate-800/80">
                  <td className="px-4 py-3 font-medium text-slate-100">{zone.name}</td>
                  <td className="px-4 py-3 text-slate-400">{zone.totalSlots}</td>
                  <td className="px-4 py-3 text-slate-400">{zone.availableSlots}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full border px-2.5 py-1 text-xs ${zone.status === "Active" ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-300" : zone.status === "Maintenance" ? "border-amber-500/20 bg-amber-500/10 text-amber-300" : "border-rose-500/20 bg-rose-500/10 text-rose-300"}`}>{zone.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon-sm" className="text-slate-300 hover:bg-slate-800 hover:text-white">
                        <PencilLine className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon-sm" className="text-rose-300 hover:bg-slate-800 hover:text-rose-200">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SettingsCard>
  );
}
