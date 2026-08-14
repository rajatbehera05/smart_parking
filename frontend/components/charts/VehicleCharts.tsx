"use client";

import React from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

const vehicleTypes = [
  { name: 'Car', value: 120 },
  { name: 'Bike', value: 60 },
  { name: 'EV', value: 30 },
];

const hourly = Array.from({ length: 24 }).map((_, i) => ({ hour: `${i}`, entries: Math.round(5 + Math.random() * 20) }));

export const VehicleCharts: React.FC = () => {
  const COLORS = ['#60A5FA', '#34D399', '#F59E0B'];
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="rounded-2xl bg-white p-4 border border-slate-200 dark:bg-slate-900/60 dark:border-slate-800">
        <h4 className="text-sm text-slate-700 dark:text-slate-400">Vehicle Type Distribution</h4>
        <div style={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={vehicleTypes} dataKey="value" nameKey="name" outerRadius={70}>
                {vehicleTypes.map((entry, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-4 border border-slate-200 dark:bg-slate-900/60 dark:border-slate-800">
        <h4 className="text-sm text-slate-700 dark:text-slate-400">Vehicle Entry by Hour</h4>
        <div style={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={hourly}>
              <XAxis dataKey="hour" stroke="#94A3B8" />
              <YAxis stroke="#94A3B8" />
              <Tooltip />
              <Line type="monotone" dataKey="entries" stroke="#F59E0B" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default VehicleCharts;
