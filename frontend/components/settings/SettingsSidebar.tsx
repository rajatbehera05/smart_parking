"use client";

import { motion } from "framer-motion";
import type { SettingsTab, SettingsTabKey } from "./types";

const tabs: SettingsTab[] = [
  { id: "general", label: "General", description: "Core identity and locale" },
  { id: "parking", label: "Parking Configuration", description: "Capacity and automation" },
  { id: "zones", label: "Parking Zones", description: "Zone operations" },
  { id: "sensors", label: "Sensor Configuration", description: "Edge device health" },
  { id: "pricing", label: "Pricing", description: "Rates and fees" },
  { id: "notifications", label: "Notifications", description: "Channel preferences" },
  { id: "security", label: "Security", description: "Access controls" },
  { id: "appearance", label: "Appearance", description: "Theme and styling" },
  { id: "backup", label: "Backup & Restore", description: "Data protection" },
  { id: "system", label: "System Information", description: "Version and runtime" },
];

export function SettingsSidebar({ activeTab, onSelectTab }: { activeTab: SettingsTabKey; onSelectTab: (tab: SettingsTabKey) => void }) {
  return (
    <aside className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-3 shadow-lg shadow-slate-950/20">
      <div className="mb-3 px-3 py-2">
        <p className="text-xs uppercase tracking-[0.24em] text-cyan-400">Configuration</p>
        <h2 className="mt-1 text-lg font-semibold text-white">System Settings</h2>
      </div>
      <div className="space-y-1">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <motion.button
              key={tab.id}
              whileHover={{ x: 2 }}
              onClick={() => onSelectTab(tab.id)}
              className={`w-full rounded-2xl px-3 py-3 text-left transition-colors ${isActive ? "bg-cyan-500/15 text-cyan-300" : "text-slate-300 hover:bg-slate-800/70 hover:text-white"}`}
            >
              <div className="font-medium">{tab.label}</div>
              <div className="mt-1 text-xs text-slate-500">{tab.description}</div>
            </motion.button>
          );
        })}
      </div>
    </aside>
  );
}
