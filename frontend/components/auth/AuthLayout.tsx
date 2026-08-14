"use client";

import * as React from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { motion } from "framer-motion";
import { Activity, Shield, Cpu, RefreshCw } from "lucide-react";

interface AuthLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  // Mock data for the interactive visualization
  const [activeSlots, setActiveSlots] = React.useState([
    { id: 1, x: 80, y: 120, status: "available" },
    { id: 2, x: 80, y: 180, status: "occupied" },
    { id: 3, x: 80, y: 240, status: "available" },
    { id: 4, x: 80, y: 300, status: "available" },
    { id: 5, x: 260, y: 120, status: "occupied" },
    { id: 6, x: 260, y: 180, status: "occupied" },
    { id: 7, x: 260, y: 240, status: "available" },
    { id: 8, x: 260, y: 300, status: "occupied" },
  ]);

  // Periodically toggle some mock slots to simulate "real-time IoT feed"
  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlots((prev) =>
        prev.map((slot) => {
          if (Math.random() > 0.7) {
            return {
              ...slot,
              status: slot.status === "available" ? "occupied" : "available",
            };
          }
          return slot;
        })
      );
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const occupiedCount = activeSlots.filter((s) => s.status === "occupied").length;
  const availableCount = activeSlots.filter((s) => s.status === "available").length;

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden">
      {/* Top Header/Navbar */}
      <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between p-4 md:p-6">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
            <Cpu className="h-5 w-5 animate-pulse" />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 blur-sm opacity-50 -z-10 group-hover:opacity-80 transition-opacity" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold tracking-tight text-slate-800 dark:text-slate-100 text-base leading-none">
              ParkFlow
            </span>
            <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold tracking-wider uppercase mt-0.5">
              IoT Parking
            </span>
          </div>
        </Link>
        <div className="flex items-center gap-3">
          <ThemeToggle />
        </div>
      </header>

      {/* Main Layout Area */}
      <main className="flex-1 flex w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 w-full min-h-screen">
          {/* Left panel - Visual Dashboard Mockup (hidden on mobile/tablet) */}
          <section className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-12 bg-gradient-to-br from-indigo-50 to-blue-50 text-slate-900 overflow-hidden border-r border-slate-200 dark:bg-slate-950 dark:text-white dark:border-slate-900">
            {/* Background elements */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-slate-200),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_top_right,var(--color-slate-900),transparent_70%)]" />
            <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-indigo-600/5 dark:bg-indigo-600/10 blur-3xl" />
            <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-600/5 dark:bg-cyan-500/10 blur-3xl" />

            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b08_1px,transparent_1px),linear-gradient(to_bottom,#1e293b08_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b08_1px,transparent_1px),linear-gradient(to_bottom,#1e293b08_1px,transparent_1px)] bg-[size:24px_24px] opacity-20" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                Smart Gateway Node Active
              </span>

              <h1 className="text-3xl xl:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 via-indigo-500 to-blue-600 dark:from-white dark:via-slate-200 dark:to-slate-400 bg-clip-text text-transparent leading-tight max-w-sm">
                Real-Time Smart IoT Parking Platform
              </h1>
              <p className="mt-4 text-slate-600 dark:text-slate-400 text-sm max-w-xs leading-relaxed">
                Connect and manage camera feeds, ultrasonic sensors, barrier gates, and reservation logs under a single unified dashboard.
              </p>
            </div>

            {/* Interactive Vector Parking Illustration */}
            <div className="relative z-10 my-8 flex items-center justify-center flex-1">
              <div className="relative w-full max-w-[340px] aspect-[4/3] bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-sm">
                <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-emerald-400 animate-pulse" />
                    <span className="text-xs font-semibold text-slate-300">Live Sensor Grid</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-slate-500 font-mono">
                    <RefreshCw className="h-3 w-3 animate-spin text-slate-500" />
                    <span>REFRESHING FEED</span>
                  </div>
                </div>

                {/* SVG Visualizing Parking Lot */}
                <svg viewBox="0 0 340 220" className="w-full h-auto">
                  {/* Central Roadway */}
                  <rect x="140" y="20" width="60" height="180" fill="#1e293b" rx="4" />
                  <line x1="170" y1="30" x2="170" y2="190" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6,6" />

                  {/* Left Parking Spots */}
                  {activeSlots.slice(0, 4).map((slot, idx) => (
                    <g key={slot.id}>
                      {/* Parking Lines */}
                      <rect x="40" y={40 + idx * 40} width="100" height="36" fill="none" stroke="#334155" strokeWidth="1" />
                      <text x="50" y={62 + idx * 40} fill="#475569" fontSize="10" fontFamily="monospace">A-0{idx + 1}</text>

                      {/* Car Graphic / Sensor status */}
                      <motion.circle
                        cx={slot.x}
                        cy={60 + idx * 40}
                        r="6"
                        animate={{
                          fill: slot.status === "available" ? "#10b981" : "#ef4444",
                          scale: slot.status === "available" ? [1, 1.15, 1] : 1,
                        }}
                        transition={{
                          repeat: slot.status === "available" ? Infinity : 0,
                          duration: 2,
                          ease: "easeInOut",
                        }}
                        className="filter drop-shadow"
                      />
                      {slot.status === "occupied" && (
                        <motion.rect
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 0.8, scale: 1 }}
                          x="70"
                          y={46 + idx * 40}
                          width="55"
                          height="24"
                          fill="#312e81"
                          stroke="#4f46e5"
                          strokeWidth="1"
                          rx="4"
                        />
                      )}
                    </g>
                  ))}

                  {/* Right Parking Spots */}
                  {activeSlots.slice(4, 8).map((slot, idx) => (
                    <g key={slot.id}>
                      {/* Parking Lines */}
                      <rect x="200" y={40 + idx * 40} width="100" height="36" fill="none" stroke="#334155" strokeWidth="1" />
                      <text x="270" y={62 + idx * 40} fill="#475569" fontSize="10" fontFamily="monospace">B-0{idx + 1}</text>

                      {/* Car Graphic / Sensor status */}
                      <motion.circle
                        cx={slot.x}
                        cy={60 + idx * 40}
                        r="6"
                        animate={{
                          fill: slot.status === "available" ? "#10b981" : "#ef4444",
                          scale: slot.status === "available" ? [1, 1.15, 1] : 1,
                        }}
                        transition={{
                          repeat: slot.status === "available" ? Infinity : 0,
                          duration: 2.2,
                          ease: "easeInOut",
                        }}
                        className="filter drop-shadow"
                      />
                      {slot.status === "occupied" && (
                        <motion.rect
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 0.8, scale: 1 }}
                          x="215"
                          y={46 + idx * 40}
                          width="55"
                          height="24"
                          fill="#312e81"
                          stroke="#4f46e5"
                          strokeWidth="1"
                          rx="4"
                        />
                      )}
                    </g>
                  ))}
                </svg>

                {/* Simulated Live Counter */}
                <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-800 text-[11px] font-semibold text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Free Slots: {availableCount}</span>
                  </div>
                  <div className="flex items-center gap-1.5 justify-end">
                    <div className="h-2 w-2 rounded-full bg-red-500" />
                    <span>Filled Slots: {occupiedCount}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom features footer */}
            <div className="relative z-10 grid grid-cols-2 gap-4 border-t border-slate-900 pt-6">
              <div className="flex items-start gap-2.5">
                <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 mt-0.5">
                  <Shield className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-200">ISO Secure</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Role-based access logs with dynamic audit tracking.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 mt-0.5">
                  <Cpu className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-200">Sensor Hub</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Sub-second telemetry sync over secure MQTT protocol.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Right panel - Centered Auth Forms */}
          <section className="col-span-1 lg:col-span-7 flex flex-col justify-center items-center p-6 sm:p-12 relative min-h-screen">
            {/* Ambient light mode backdrop spots */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/20 via-white to-indigo-100/10 dark:from-slate-950 dark:via-slate-950 dark:to-indigo-950/20 -z-20" />

            {/* Content centered container */}
            <div className="w-full flex justify-center items-center py-12 md:py-6">
              {children}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default AuthLayout;
