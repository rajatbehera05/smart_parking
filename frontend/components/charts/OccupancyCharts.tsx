"use client";

import React from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { occupancy } from "@/components/reports/mockData";

export const OccupancyCharts: React.FC = () => {
  const COLORS = ["#60A5FA", "#34D399", "#F59E0B"];
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="rounded-2xl bg-white p-4 border border-slate-200 dark:bg-slate-900/60 dark:border-slate-800">
        <h4 className="text-sm text-slate-700 dark:text-slate-400">Zone Utilization</h4>
        <div style={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={occupancy.zones} dataKey="occupancy" nameKey="zone" outerRadius={70} fill="#8884d8">
                {occupancy.zones.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-4 border border-slate-200 dark:bg-slate-900/60 dark:border-slate-800">
        <h4 className="text-sm text-slate-700 dark:text-slate-400">Available vs Occupied</h4>
        <div style={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={occupancy.zones}>
              <XAxis dataKey="zone" stroke="#94A3B8" />
              <YAxis stroke="#94A3B8" />
              <Tooltip />
              <Bar dataKey="occupancy" fill="#60A5FA" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default OccupancyCharts;
