"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  CartesianGrid 
} from "recharts";

// Mock Data
const healthRatioData = [
  { name: "Online", value: 42, color: "#34d399" },
  { name: "Offline", value: 3, color: "#f87171" },
  { name: "Warning", value: 2, color: "#fbbf24" },
  { name: "Updating", value: 1, color: "#22d3ee" },
  { name: "Maintenance", value: 2, color: "#c084fc" },
];

const occupancyTrendData = [
  { hour: "00:00", occupancy: 35 },
  { hour: "04:00", occupancy: 20 },
  { hour: "08:00", occupancy: 65 },
  { hour: "12:00", occupancy: 88 },
  { hour: "16:00", occupancy: 82 },
  { hour: "20:00", occupancy: 58 },
  { hour: "23:59", occupancy: 42 },
];

const batterySignalData = [
  { sensor: "SNR-001", battery: 82, signal: 94 },
  { sensor: "SNR-002", battery: 78, signal: 90 },
  { sensor: "SNR-003", battery: 64, signal: 72 },
  { sensor: "SNR-004", battery: 21, signal: 35 },
  { sensor: "SNR-005", battery: 73, signal: 81 },
  { sensor: "SNR-006", battery: 48, signal: 56 },
  { sensor: "SNR-007", battery: 94, signal: 96 },
];

const dailyActivityData = [
  { time: "09:00", pings: 320 },
  { time: "10:00", pings: 410 },
  { time: "11:00", pings: 480 },
  { time: "12:00", pings: 512 },
  { time: "13:00", pings: 420 },
  { time: "14:00", pings: 560 },
  { time: "15:00", pings: 440 },
  { time: "16:00", pings: 380 },
];

export function SensorAnalytics() {
  const chartCardStyle = "border border-slate-800 bg-slate-900/60 backdrop-blur-md rounded-2xl";

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      
      {/* 1. Health Status Distribution */}
      <Card className={chartCardStyle}>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-bold text-white">Sensor Health Distribution</CardTitle>
          <CardDescription className="text-xs text-slate-400">Total ratio of operational sensor states.</CardDescription>
        </CardHeader>
        <CardContent className="h-[250px] flex items-center justify-between">
          <div className="w-1/2 h-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={healthRatioData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {healthRatioData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: "#020617", border: "1px solid #1e293b", borderRadius: "12px", fontSize: "10px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="w-1/2 space-y-2 text-[11px] text-slate-400 pl-4 border-l border-slate-800">
            {healthRatioData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
                <span className="font-mono text-white font-semibold">{item.value} nodes</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 2. Occupancy Trend */}
      <Card className={chartCardStyle}>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-bold text-white">Occupancy Trend % (24h)</CardTitle>
          <CardDescription className="text-xs text-slate-400">Fluctuations in parking occupancy percentage.</CardDescription>
        </CardHeader>
        <CardContent className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={occupancyTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorOcc" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="hour" stroke="#64748b" fontSize={10} />
              <YAxis stroke="#64748b" fontSize={10} domain={[0, 100]} />
              <Tooltip contentStyle={{ backgroundColor: "#020617", border: "1px solid #1e293b", borderRadius: "12px", fontSize: "10px" }} />
              <Area type="monotone" dataKey="occupancy" stroke="#22d3ee" strokeWidth={2} fillOpacity={1} fill="url(#colorOcc)" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* 3. Battery Levels & Signal strength */}
      <Card className={chartCardStyle}>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-bold text-white">Battery vs. Signal Strength</CardTitle>
          <CardDescription className="text-xs text-slate-400">Status diagnostics side-by-side indicator.</CardDescription>
        </CardHeader>
        <CardContent className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={batterySignalData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="sensor" stroke="#64748b" fontSize={10} />
              <YAxis stroke="#64748b" fontSize={10} />
              <Tooltip contentStyle={{ backgroundColor: "#020617", border: "1px solid #1e293b", borderRadius: "12px", fontSize: "10px" }} />
              <Bar dataKey="battery" fill="#a78bfa" radius={[4, 4, 0, 0]} name="Battery %" />
              <Bar dataKey="signal" fill="#f43f5e" radius={[4, 4, 0, 0]} name="Signal %" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* 4. Event Heartbeat Frequency */}
      <Card className={chartCardStyle}>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-bold text-white">Daily Sensor Activity (Heartbeats)</CardTitle>
          <CardDescription className="text-xs text-slate-400">Total data pings and occupancy triggers processed.</CardDescription>
        </CardHeader>
        <CardContent className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dailyActivityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="time" stroke="#64748b" fontSize={10} />
              <YAxis stroke="#64748b" fontSize={10} />
              <Tooltip contentStyle={{ backgroundColor: "#020617", border: "1px solid #1e293b", borderRadius: "12px", fontSize: "10px" }} />
              <Line type="monotone" dataKey="pings" stroke="#fbbf24" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      
    </div>
  );
}
