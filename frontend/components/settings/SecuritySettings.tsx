"use client";

import { SettingsCard } from "./SettingsCard";
import { SettingsForm } from "./SettingsForm";
import { Button } from "@/components/ui/button";

export function SecuritySettings() {
  return (
    <SettingsCard title="Security" description="Apply account and session controls to strengthen platform security.">
      <SettingsForm>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-300">
            <span>Session Timeout</span>
            <input defaultValue="30 min" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Password Length</span>
            <input defaultValue="12 characters" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Two Factor Authentication</span>
            <input defaultValue="Enabled" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Auto Logout</span>
            <input defaultValue="Enabled" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Login Attempts</span>
            <input defaultValue="5" className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-sm text-slate-100 outline-none" />
          </label>
        </div>
        <div className="mt-6">
          <Button className="bg-cyan-500 text-slate-950 hover:bg-cyan-400">Update Security</Button>
        </div>
      </SettingsForm>
    </SettingsCard>
  );
}
