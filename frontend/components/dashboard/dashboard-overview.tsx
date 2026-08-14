"use client";

import { motion } from "framer-motion";
import { Activity, BellRing, CarFront, Clock3, LayoutGrid, MapPin, Radio, ShieldCheck, Sparkles, TrendingUp, Wallet, Zap } from "lucide-react";
import { StatCard } from "@/components/cards/stat-card";
import { AnalyticsCharts } from "@/components/charts/analytics-charts";
import { SectionCard } from "@/components/common/section-card";
import { Button } from "@/components/ui/button";

const stats = [
  {
    title: "Total Parking Slots",
    value: "320",
    description: "Across 5 intelligent zones",
    change: "+8.2%",
    trend: "up" as const,
    icon: LayoutGrid,
  },
  {
    title: "Available Slots",
    value: "96",
    description: "Ready for instant arrival",
    change: "+3.1%",
    trend: "up" as const,
    icon: CarFront,
  },
  {
    title: "Occupied Slots",
    value: "198",
    description: "Vehicles currently on campus",
    change: "-2.4%",
    trend: "down" as const,
    icon: Zap,
  },
  {
    title: "Reserved Slots",
    value: "26",
    description: "Confirmed bookings for today",
    change: "+12.0%",
    trend: "up" as const,
    icon: Clock3,
  },
  {
    title: "Active Vehicles",
    value: "184",
    description: "Live vehicles in the network",
    change: "+5.8%",
    trend: "up" as const,
    icon: Activity,
  },
  {
    title: "Revenue Today",
    value: "$14.8k",
    description: "Payments processed this day",
    change: "+14.6%",
    trend: "up" as const,
    icon: Wallet,
  },
];

const parkingGrid = [
  { id: "A1", status: "available" },
  { id: "A2", status: "occupied" },
  { id: "A3", status: "reserved" },
  { id: "A4", status: "available" },
  { id: "A5", status: "maintenance" },
  { id: "B1", status: "available" },
  { id: "B2", status: "occupied" },
  { id: "B3", status: "available" },
  { id: "B4", status: "reserved" },
  { id: "B5", status: "occupied" },
  { id: "C1", status: "available" },
  { id: "C2", status: "reserved" },
  { id: "C3", status: "occupied" },
  { id: "C4", status: "available" },
  { id: "C5", status: "maintenance" },
];

const activities = [
  { title: "Vehicle entered", detail: "Tesla Model Y • Gate North", time: "2 min ago", tone: "success" },
  { title: "Reservation created", detail: "Premium Bay B4 • Staff member", time: "8 min ago", tone: "info" },
  { title: "Payment completed", detail: "Invoice #2410 • Card approved", time: "12 min ago", tone: "success" },
  { title: "Sensor offline", detail: "Zone C • Camera node 3", time: "16 min ago", tone: "warning" },
  { title: "Vehicle exited", detail: "BMW i4 • Gate South", time: "22 min ago", tone: "neutral" },
];

const sensors = [
  { name: "North Entrance Camera", status: "Online", strength: "94%", battery: "82%", updated: "2s ago" },
  { name: "Bay A-03 Sensor", status: "Online", strength: "88%", battery: "71%", updated: "8s ago" },
  { name: "South Gate Loop", status: "Degraded", strength: "61%", battery: "46%", updated: "24s ago" },
  { name: "Zone D Radar", status: "Offline", strength: "0%", battery: "12%", updated: "1m ago" },
];

const quickActions = [
  { label: "Add Vehicle", icon: CarFront },
  { label: "Reserve Slot", icon: Clock3 },
  { label: "View Reports", icon: TrendingUp },
  { label: "Manage Sensors", icon: Radio },
  { label: "Manage Users", icon: ShieldCheck },
];

export function DashboardOverview() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="overflow-hidden rounded-[28px] border border-border bg-card p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/70 dark:shadow-[0_18px_80px_rgba(2,6,23,0.45)] dark:backdrop-blur-xl"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary dark:text-cyan-300">
              <Sparkles className="h-4 w-4" />
              Smart Parking Command Center
            </div>
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-muted-foreground">Dashboard</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Welcome back, Operations Team</h2>
              <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
                Live oversight for occupancy, reservations, sensor health, and revenue in one polished workspace.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-foreground">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1.5 dark:border-slate-800 dark:bg-slate-800/70">
                <MapPin className="h-4 w-4 text-primary dark:text-cyan-400" />
                Downtown Campus • Zone A-E
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1.5 dark:border-slate-800 dark:bg-slate-800/70">
                <BellRing className="h-4 w-4 text-primary dark:text-cyan-400" />
                12 alerts in queue
              </span>
            </div>
          </div>

          <div className="flex flex-col items-start gap-3 rounded-2xl border border-border bg-slate-50 p-4 sm:items-end dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-sm text-muted-foreground">Tuesday, July 22 • 14:32:17</div>
            <div className="flex items-center gap-2 text-xl font-semibold text-foreground">
              <Clock3 className="h-5 w-5 text-primary dark:text-cyan-400" /> Live time synced
            </div>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Open control panel
            </Button>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat, index) => (
          <motion.div key={stat.title} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, delay: index * 0.04 }}>
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      <AnalyticsCharts />

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <SectionCard
          title="Parking Overview"
          description="A dynamic visual map of slot states across the facility."
          icon={<LayoutGrid className="h-4 w-4" />}
        >
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
            {parkingGrid.map((slot) => (
              <motion.div
                key={slot.id}
                layout
                whileHover={{ scale: 1.02, y: -2 }}
                className={`rounded-2xl border px-3 py-4 text-center text-sm font-semibold shadow-sm transition-all ${
                  slot.status === "available"
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"
                    : slot.status === "occupied"
                      ? "border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-300"
                      : slot.status === "reserved"
                        ? "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-300"
                        : "border-border bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400"
                }`}
              >
                <div className="text-[11px] uppercase tracking-[0.22em] text-slate-400">{slot.id}</div>
                <div className="mt-2 capitalize">{slot.status}</div>
              </motion.div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-400">
            <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />Available</span>
            <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-rose-400" />Occupied</span>
            <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-amber-400" />Reserved</span>
            <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-slate-500" />Maintenance</span>
          </div>
        </SectionCard>

        <SectionCard title="Recent Activity" description="The latest events flowing through the parking network." icon={<Activity className="h-4 w-4" />}>
          <div className="space-y-3">
            {activities.map((activity) => (
              <div key={activity.title} className="flex items-start gap-3 rounded-2xl border border-border bg-white p-3 dark:border-slate-800/80 dark:bg-slate-950/60">
                <div className={`mt-0.5 h-2.5 w-2.5 rounded-full ${activity.tone === "success" ? "bg-emerald-400" : activity.tone === "info" ? "bg-cyan-400" : activity.tone === "warning" ? "bg-amber-400" : "bg-slate-400"}`} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-foreground">{activity.title}</p>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{activity.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <SectionCard title="Sensor Health" description="Operational readiness and telemetry quality across the site." icon={<Radio className="h-4 w-4" />}>
          <div className="grid gap-3 md:grid-cols-2">
            {sensors.map((sensor) => (
              <div key={sensor.name} className="rounded-2xl border border-border bg-card p-4 dark:border-slate-800/80 dark:bg-slate-950/60">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-foreground">{sensor.name}</p>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${sensor.status === "Online" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300" : sensor.status === "Degraded" ? "bg-amber-500/10 text-amber-600 dark:text-amber-300" : "bg-rose-500/10 text-rose-600 dark:text-rose-300"}`}>
                    {sensor.status}
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-muted-foreground">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Signal</p>
                    <p className="mt-1 font-medium text-foreground">{sensor.strength}</p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Battery</p>
                    <p className="mt-1 font-medium text-foreground">{sensor.battery}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">Last updated {sensor.updated}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Quick Actions" description="Common operational tasks for the control team." icon={<Zap className="h-4 w-4" />}>
          <div className="grid gap-3 sm:grid-cols-2">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Button key={action.label} variant="outline" className="h-auto justify-start gap-3 border-border bg-card px-4 py-4 text-left text-foreground hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200 dark:hover:bg-slate-800">
                  <span className="rounded-xl bg-primary/10 p-2 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium">{action.label}</span>
                </Button>
              );
            })}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
