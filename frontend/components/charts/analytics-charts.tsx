"use client";

import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SectionCard } from "@/components/common/section-card";
import { Activity, BarChart3, LineChart as LineChartIcon, TrendingUp } from "lucide-react";

const occupancyData = [
  { time: "06:00", occupancy: 42 },
  { time: "08:00", occupancy: 58 },
  { time: "10:00", occupancy: 64 },
  { time: "12:00", occupancy: 73 },
  { time: "14:00", occupancy: 81 },
  { time: "16:00", occupancy: 76 },
  { time: "18:00", occupancy: 88 },
  { time: "20:00", occupancy: 92 },
];

const revenueData = [
  { day: "Mon", revenue: 7200 },
  { day: "Tue", revenue: 8100 },
  { day: "Wed", revenue: 7600 },
  { day: "Thu", revenue: 9200 },
  { day: "Fri", revenue: 10100 },
  { day: "Sat", revenue: 11800 },
  { day: "Sun", revenue: 10900 },
];

const entryData = [
  { hour: "06", entries: 12 },
  { hour: "08", entries: 22 },
  { hour: "10", entries: 18 },
  { hour: "12", entries: 30 },
  { hour: "14", entries: 27 },
  { hour: "16", entries: 35 },
  { hour: "18", entries: 29 },
  { hour: "20", entries: 16 },
];

const zoneData = [
  { zone: "A", utilization: 84 },
  { zone: "B", utilization: 71 },
  { zone: "C", utilization: 66 },
  { zone: "D", utilization: 91 },
  { zone: "E", utilization: 58 },
];

function ChartShell({ title, description, icon, children }: { title: string; description: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <SectionCard title={title} description={description} icon={icon} className="h-full">
      <div className="h-[260px] w-full">{children}</div>
    </SectionCard>
  );
}

export function AnalyticsCharts() {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35 }}>
        <ChartShell title="Parking Occupancy Trend" description="Peak demand across the day with live balancing insights." icon={<TrendingUp className="h-4 w-4" />}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={occupancyData}>
              <defs>
                <linearGradient id="occupancyGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.04} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(148,163,184,0.16)" vertical={false} />
              <XAxis dataKey="time" tickLine={false} axisLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="occupancy" stroke="#22d3ee" fill="url(#occupancyGradient)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartShell>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35, delay: 0.05 }}>
        <ChartShell title="Revenue Trend" description="Revenue flow stabilized across the week with strong weekend demand." icon={<LineChartIcon className="h-4 w-4" />}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenueData}>
              <CartesianGrid stroke="rgba(148,163,184,0.16)" vertical={false} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartShell>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35, delay: 0.1 }}>
        <ChartShell title="Vehicle Entry by Hour" description="Traffic intensity is highest around lunch and early evening." icon={<Activity className="h-4 w-4" />}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={entryData}>
              <CartesianGrid stroke="rgba(148,163,184,0.16)" vertical={false} />
              <XAxis dataKey="hour" tickLine={false} axisLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="entries" fill="#34d399" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartShell>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35, delay: 0.15 }}>
        <ChartShell title="Parking Utilization by Zone" description="Zone D is the highest-traffic location and benefits from spillover balancing." icon={<BarChart3 className="h-4 w-4" />}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={zoneData}>
              <CartesianGrid stroke="rgba(148,163,184,0.16)" vertical={false} />
              <XAxis dataKey="zone" tickLine={false} axisLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Bar dataKey="utilization" fill="#f59e0b" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartShell>
      </motion.div>
    </div>
  );
}
