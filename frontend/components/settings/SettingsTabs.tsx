"use client";

import { motion } from "framer-motion";
import type { SettingsTabKey } from "./types";

const tabs = [
  { id: "general", label: "General" },
  { id: "parking", label: "Parking Configuration" },
  { id: "zones", label: "Parking Zones" },
  { id: "sensors", label: "Sensor Configuration" },
  { id: "pricing", label: "Pricing" },
  { id: "notifications", label: "Notifications" },
  { id: "security", label: "Security" },
  { id: "appearance", label: "Appearance" },
  { id: "backup", label: "Backup & Restore" },
  { id: "system", label: "System Information" },
] as const;

export function SettingsTabs({ activeTab, onSelectTab }: { activeTab: SettingsTabKey; onSelectTab: (tab: SettingsTabKey) => void }) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <motion.button
            key={tab.id}
            whileHover={{ y: -1 }}
            onClick={() => onSelectTab(tab.id)}
            className={`rounded-full border px-3 py-2 text-sm transition-colors ${isActive ? "border-cyan-500/30 bg-cyan-500/15 text-cyan-300" : "border-slate-700 bg-slate-900/70 text-slate-300 hover:bg-slate-800"}`}
          >
            {tab.label}
          </motion.button>
        );
      })}
    </div>
  );
}
