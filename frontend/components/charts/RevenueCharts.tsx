"use client";

import React from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar } from "recharts";
import { revenueSeries } from "@/components/reports/mockData";

export const RevenueCharts: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="rounded-2xl bg-white p-4 border border-slate-200 dark:bg-slate-900/60 dark:border-slate-800">
        <h4 className="text-sm text-slate-700 dark:text-slate-400">Daily Revenue</h4>
        <div style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenueSeries.daily}>
              <XAxis dataKey="day" stroke="#94A3B8" />
              <YAxis stroke="#94A3B8" />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#60A5FA" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-4 border border-slate-200 dark:bg-slate-900/60 dark:border-slate-800">
        <h4 className="text-sm text-slate-700 dark:text-slate-400">Monthly Revenue</h4>
        <div style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueSeries.monthly}>
              <XAxis dataKey="month" stroke="#94A3B8" />
              <YAxis stroke="#94A3B8" />
              <Tooltip />
              <Bar dataKey="revenue" fill="#34D399" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default RevenueCharts;
