"use client";

import { SettingsCard } from "./SettingsCard";

export function SystemInfo() {
  const info = [
    { label: "Application Version", value: "v3.2.1" },
    { label: "Backend Version", value: "v2.9.0" },
    { label: "Database Version", value: "PostgreSQL 16" },
    { label: "Node Version", value: "v22.11.0" },
    { label: "Framework", value: "Next.js 15 / React 19" },
    { label: "Last Backup", value: "Today, 03:40 UTC" },
    { label: "System Uptime", value: "14d 6h 22m" },
  ];

  return (
    <SettingsCard title="System Information" description="Inspect platform versions and runtime health.">
      <div className="grid gap-4 md:grid-cols-2">
        {info.map((item) => (
          <div key={item.label} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{item.label}</p>
            <p className="mt-2 text-sm font-medium text-slate-100">{item.value}</p>
          </div>
        ))}
      </div>
    </SettingsCard>
  );
}
