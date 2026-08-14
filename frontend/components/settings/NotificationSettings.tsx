"use client";

import { SettingsCard } from "./SettingsCard";
import { ToggleSwitch } from "./ToggleSwitch";
import { notificationSettings } from "./mock-data";
import { useState } from "react";

export function NotificationSettings() {
  const [settings, setSettings] = useState(notificationSettings);

  const toggleSetting = (id: string) => {
    setSettings((current) => current.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item)));
  };

  return (
    <SettingsCard title="Notifications" description="Manage alert channels and notification preferences for operations teams.">
      <div className="space-y-3">
        {settings.map((setting) => (
          <div key={setting.id} className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3">
            <div>
              <p className="font-medium text-slate-100">{setting.label}</p>
              <p className="text-sm text-slate-500">{setting.enabled ? "Enabled" : "Disabled"}</p>
            </div>
            <ToggleSwitch enabled={setting.enabled} onChange={() => toggleSetting(setting.id)} />
          </div>
        ))}
      </div>
    </SettingsCard>
  );
}
