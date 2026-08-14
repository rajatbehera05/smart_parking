"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Plus,
  Trash2,
  RefreshCw,
  Cpu,
  Sliders,
  Download,
  Loader2,
  CheckCircle,
  Wrench
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

interface SensorQuickActionsProps {
  onAdd: () => void;
  onRemove: () => void;
  onRestartAll: () => void;
  onUpdateFirmwareAll: () => void;
  onCalibrateAll: () => void;
  onExport: () => void;
}

export function SensorQuickActions({
  onAdd,
  onRemove,
  onRestartAll,
  onUpdateFirmwareAll,
  onCalibrateAll,
  onExport
}: SensorQuickActionsProps) {

  const [loadingAction, setLoadingAction] = useState<string | null>(null);
  const [successAction, setSuccessAction] = useState<string | null>(null);

  const triggerMockAction = (name: string, callback: () => void) => {
    setLoadingAction(name);
    setTimeout(() => {
      setLoadingAction(null);
      setSuccessAction(name);
      callback();
      setTimeout(() => setSuccessAction(null), 2000);
    }, 1500);
  };

  const actionButton = (
    label: string,
    icon: React.ComponentType<any>,
    actionKey: string,
    callback: () => void,
    variant: "default" | "outline" | "destructive" = "outline"
  ) => {
    const Icon = icon;
    const isLoading = loadingAction === actionKey;
    const isSuccess = successAction === actionKey;

    return (
      <Button
        onClick={() => triggerMockAction(actionKey, callback)}
        disabled={!!loadingAction}
        variant={variant}
        className={`w-full flex items-center justify-center gap-2 h-11 rounded-xl transition-all border ${variant === "outline"
            ? "border-slate-800 bg-slate-950/20 hover:bg-slate-800 text-slate-200"
            : ""
          }`}
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin text-cyan-400" />
        ) : isSuccess ? (
          <CheckCircle className="h-4 w-4 text-emerald-400" />
        ) : (
          <Icon className="h-4 w-4 text-cyan-400 shrink-0" />
        )}
        <span className="truncate">{label}</span>
      </Button>
    );
  };

  return (
    <Card className="border border-slate-800 bg-slate-900/60 backdrop-blur-md rounded-2xl">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
          <Wrench className="h-5 w-5 text-cyan-400" />
          Network Quick Actions
        </CardTitle>
        <CardDescription className="text-slate-400">
          Simulate commands to connected slots and ultrasonic sensors.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          {actionButton("Add Sensor", Plus, "add", onAdd, "default")}
          {actionButton("Remove Sensor", Trash2, "remove", onRemove, "destructive")}
          {actionButton("Restart All", RefreshCw, "restart", onRestartAll)}
          {actionButton("Firmware Update", Cpu, "firmware", onUpdateFirmwareAll)}
          {actionButton("Calibrate Nodes", Sliders, "calibrate", onCalibrateAll)}
          {actionButton("Export Sensors", Download, "export", onExport)}
        </div>
      </CardContent>
    </Card>
  );
}
