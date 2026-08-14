"use client";

import { SettingsCard } from "./SettingsCard";
import { SettingsForm } from "./SettingsForm";
import { Button } from "@/components/ui/button";

export function AppearanceSettings() {
  return (
    <SettingsCard title="Appearance" description="Adjust the visual presentation across the enterprise control center.">
      <SettingsForm>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-300">
            <span>Theme</span>
            <select defaultValue="Dark" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none">
              <option>Dark</option>
              <option>Light</option>
              <option>System</option>
            </select>
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Primary Color</span>
            <input defaultValue="#06b6d4" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Accent Color</span>
            <input defaultValue="#8b5cf6" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Font Size</span>
            <select defaultValue="Medium" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none">
              <option>Small</option>
              <option>Medium</option>
              <option>Large</option>
            </select>
          </label>
        </div>
        <div className="mt-6">
          <Button className="bg-cyan-500 text-slate-950 hover:bg-cyan-400">Save</Button>
        </div>
      </SettingsForm>
    </SettingsCard>
  );
}
