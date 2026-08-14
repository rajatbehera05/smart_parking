"use client";

import { DatabaseBackup, FolderUp, Download, Upload } from "lucide-react";
import { SettingsCard } from "./SettingsCard";
import { Button } from "@/components/ui/button";

export function BackupSettings() {
  const actions = [
    { title: "Backup Database", description: "Create a secure backup of the current parking system configuration.", icon: DatabaseBackup },
    { title: "Restore Database", description: "Restore a previously saved database snapshot.", icon: FolderUp },
    { title: "Export Configuration", description: "Export the current settings as a JSON package.", icon: Download },
    { title: "Import Configuration", description: "Import a saved configuration bundle into the system.", icon: Upload },
  ];

  return (
    <SettingsCard title="Backup & Restore" description="Safeguard the platform with backup and import/export controls.">
      <div className="grid gap-4 md:grid-cols-2">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <div key={action.title} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-2 text-cyan-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-slate-100">{action.title}</p>
                  <p className="text-sm text-slate-500">{action.description}</p>
                </div>
              </div>
              <div className="mt-4">
                <Button variant="outline" className="border-slate-700 bg-slate-900/70 text-slate-100 hover:bg-slate-800">
                  {action.title}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </SettingsCard>
  );
}
