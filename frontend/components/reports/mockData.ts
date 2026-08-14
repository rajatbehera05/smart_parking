import { KPIStats, ReportItem, Zone } from "./types";

const now = new Date();
const iso = (d: Date) => d.toISOString();

export const kpi: KPIStats = {
  totalRevenue: 254320,
  todaysRevenue: 8420,
  weeklyRevenue: 45210,
  monthlyRevenue: 124520,
  yearlyRevenue: 254320,
  avgDurationMinutes: 78,
  avgOccupancyRate: 69.4,
  peakHour: "18:00 - 19:00",
};

export const revenueSeries = {
  daily: Array.from({ length: 7 }).map((_, i) => ({ day: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i], revenue: Math.round(200 + Math.random() * 800) })),
  monthly: Array.from({ length: 12 }).map((_, i) => ({ month: i + 1, revenue: Math.round(5000 + Math.random() * 20000) })),
  yearly: Array.from({ length: 5 }).map((_, i) => ({ year: 2021 + i, revenue: Math.round(50000 + Math.random() * 200000) })),
};

export const occupancy = {
  zones: (['A','B','C'] as Zone[]).map((z) => ({ zone: z, occupancy: Math.round(40 + Math.random() * 60) })),
};

export const reports: ReportItem[] = [
  { id: 'R-1001', name: 'Daily Summary', generatedBy: 'System', createdAt: iso(new Date(now.getTime() - 1000*60*60*24)), fileType: 'PDF', status: 'Ready' },
  { id: 'R-1002', name: 'Weekly Revenue', generatedBy: 'Analyst', createdAt: iso(new Date(now.getTime() - 1000*60*60*48)), fileType: 'CSV', status: 'Ready' },
  { id: 'R-1003', name: 'Sensor Health', generatedBy: 'System', createdAt: iso(new Date(now.getTime() - 1000*60*60*72)), fileType: 'XLSX', status: 'Processing' },
];
