"use client";

import { motion } from "framer-motion";
import { RadioTower, Wifi, Cpu } from "lucide-react";
import { SettingsCard } from "./SettingsCard";
import { sensors } from "./mock-data";

export function SensorSettings() {
  return (
    <SettingsCard title="Sensor Configuration" description="Monitor edge devices and simulate non-live hardware with clear status labels.">
      <div className="grid gap-4 lg:grid-cols-2">
        {sensors.map((sensor, index) => (
          <motion.div key={sensor.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`rounded-full p-2 ${sensor.status === "Connected (Live Hardware)" ? "bg-emerald-500/10 text-emerald-300" : "bg-slate-800 text-slate-400"}`}>
                  <RadioTower className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-medium text-slate-100">{sensor.parkingSlot}</p>
                  <p className="text-xs text-slate-500">{sensor.sensorId}</p>
                </div>
              </div>
              <span className={`rounded-full px-2.5 py-1 text-xs ${sensor.status === "Connected (Live Hardware)" ? "bg-emerald-500/10 text-emerald-300" : "bg-slate-800/80 text-slate-400"}`}>
                {sensor.status}
              </span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-500"><Cpu className="h-3.5 w-3.5" /> ESP32 ID</p>
                <p className="mt-2 text-sm text-slate-200">{sensor.esp32Id}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-500"><Wifi className="h-3.5 w-3.5" /> Signal Strength</p>
                <p className="mt-2 text-sm text-slate-200">{sensor.signalStrength}</p>
              </div>
            </div>
            <div className="mt-3 rounded-xl border border-slate-800 bg-slate-900/70 p-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Firmware Version</p>
              <p className="mt-2 text-sm text-slate-200">{sensor.firmwareVersion}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </SettingsCard>
  );
}
