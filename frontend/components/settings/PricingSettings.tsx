"use client";

import { SettingsCard } from "./SettingsCard";
import { SettingsForm } from "./SettingsForm";
import { Button } from "@/components/ui/button";

export function PricingSettings() {
  return (
    <SettingsCard title="Pricing" description="Define rates, pass options, and penalty fees for parking usage.">
      <SettingsForm>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-300">
            <span>Base Parking Fee</span>
            <input defaultValue="$5.00" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Hourly Rate</span>
            <input defaultValue="$2.50" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Daily Rate</span>
            <input defaultValue="$18.00" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Monthly Pass</span>
            <input defaultValue="$120.00" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Penalty Fee</span>
            <input defaultValue="$25.00" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>GST Percentage</span>
            <input defaultValue="8%" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Discount Percentage</span>
            <input defaultValue="10%" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
        </div>
        <div className="mt-6">
          <Button className="bg-cyan-500 text-slate-950 hover:bg-cyan-400">Save</Button>
        </div>
      </SettingsForm>
    </SettingsCard>
  );
}
