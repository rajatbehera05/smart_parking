"use client";

import React from "react";
import { kpi } from "./mockData";
import { motion } from "framer-motion";

const items = [
  { label: "Total Revenue", value: kpi.totalRevenue },
  { label: "Today's Revenue", value: kpi.todaysRevenue },
  { label: "Weekly Revenue", value: kpi.weeklyRevenue },
  { label: "Monthly Revenue", value: kpi.monthlyRevenue },
  { label: "Yearly Revenue", value: kpi.yearlyRevenue },
  { label: "Avg Duration (min)", value: kpi.avgDurationMinutes },
  { label: "Avg Occupancy (%)", value: kpi.avgOccupancyRate },
  { label: "Peak Hour", value: kpi.peakHour },
];

export const ReportCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {items.map((it, idx) => (
        <motion.div key={idx} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} className="rounded-2xl bg-white p-4 border border-slate-200 dark:bg-slate-900/60 dark:border-slate-800">
          <div className="text-sm text-slate-600 dark:text-slate-400">{it.label}</div>
          <div className="text-xl font-semibold text-slate-900 dark:text-white mt-2">{typeof it.value === 'number' ? (it.label.includes('Revenue') ? `₹${it.value.toLocaleString()}` : it.value) : it.value}</div>
        </motion.div>
      ))}
    </div>
  );
};

export default ReportCards;
