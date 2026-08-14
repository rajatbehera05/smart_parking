"use client";

import { SettingsCard } from "./SettingsCard";
import { SettingsForm } from "./SettingsForm";
import { Button } from "@/components/ui/button";

export function ParkingSettings() {
  return (
    <SettingsCard title="Parking Configuration" description="Tune the core operating parameters for the parking ecosystem.">
      <SettingsForm>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-300">
            <span>Total Parking Capacity</span>
            <input defaultValue="640" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Number of Floors</span>
            <input defaultValue="4" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Number of Zones</span>
            <input defaultValue="4" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
        </div>
        <div className="mt-6 space-y-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
          {[
            { label: "Enable Reservations", checked: true },
            { label: "Enable Guest Parking", checked: true },
            { label: "Enable Auto Slot Assignment", checked: false },
          ].map((item) => (
            <label key={item.label} className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-3 text-sm text-slate-200">
              <span>{item.label}</span>
              <input type="checkbox" defaultChecked={item.checked} className="h-4 w-4 rounded border-slate-700 bg-slate-800" />
            </label>
          ))}
        </div>
        <div className="mt-6">
          <Button className="bg-cyan-500 text-slate-950 hover:bg-cyan-400">Save</Button>
        </div>
      </SettingsForm>
    </SettingsCard>
  );
}
