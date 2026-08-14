"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { SettingsSidebar } from "@/components/settings/SettingsSidebar";
import { SettingsTabs } from "@/components/settings/SettingsTabs";
import { AppearanceSettings } from "@/components/settings/AppearanceSettings";
import { BackupSettings } from "@/components/settings/BackupSettings";
import { GeneralSettings } from "@/components/settings/GeneralSettings";
import { NotificationSettings } from "@/components/settings/NotificationSettings";
import { ParkingSettings } from "@/components/settings/ParkingSettings";
import { PricingSettings } from "@/components/settings/PricingSettings";
import { SecuritySettings } from "@/components/settings/SecuritySettings";
import { SensorSettings } from "@/components/settings/SensorSettings";
import { SystemInfo } from "@/components/settings/SystemInfo";
import { ZoneSettings } from "@/components/settings/ZoneSettings";
import type { SettingsTabKey } from "@/components/settings/types";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTabKey>("general");

  const renderTab = () => {
    switch (activeTab) {
      case "general":
        return <GeneralSettings />;
      case "parking":
        return <ParkingSettings />;
      case "zones":
        return <ZoneSettings />;
      case "sensors":
        return <SensorSettings />;
      case "pricing":
        return <PricingSettings />;
      case "notifications":
        return <NotificationSettings />;
      case "security":
        return <SecuritySettings />;
      case "appearance":
        return <AppearanceSettings />;
      case "backup":
        return <BackupSettings />;
      case "system":
        return <SystemInfo />;
      default:
        return <GeneralSettings />;
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/20">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">Enterprise Configuration</p>
              <h1 className="mt-2 text-3xl font-semibold text-white">Settings & System Configuration</h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">Manage the parking system’s global configuration, tenant operations, infrastructure health, and security posture from a single modern control surface.</p>
            </div>
            <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-300">Production-ready configuration center</div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[280px_1fr]">
          <SettingsSidebar activeTab={activeTab} onSelectTab={setActiveTab} />

          <div>
            <SettingsTabs activeTab={activeTab} onSelectTab={setActiveTab} />
            {renderTab()}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
