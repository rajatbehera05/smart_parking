"use client";

import { SettingsCard } from "./SettingsCard";
import { SettingsForm } from "./SettingsForm";
import { Button } from "@/components/ui/button";

export function GeneralSettings() {
  return (
    <SettingsCard title="General Settings" description="Define the organization identity and regional preferences for the parking system.">
      <SettingsForm>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-300">
            <span>Parking System Name</span>
            <input defaultValue="ParkFlow Enterprise" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Organization Name</span>
            <input defaultValue="Metro Smart Parking" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Address</span>
            <input defaultValue="425 Harbor Avenue, Suite 900" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Contact Email</span>
            <input defaultValue="ops@metroparking.io" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Contact Number</span>
            <input defaultValue="+1 415 555 0198" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Time Zone</span>
            <input defaultValue="America/Los_Angeles" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Date Format</span>
            <input defaultValue="MM/DD/YYYY" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Language</span>
            <input defaultValue="English" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button className="bg-cyan-500 text-slate-950 hover:bg-cyan-400">Save</Button>
          <Button variant="outline" className="border-slate-700 bg-slate-900/70 text-slate-100 hover:bg-slate-800">Reset</Button>
        </div>
      </SettingsForm>
    </SettingsCard>
  );
}
