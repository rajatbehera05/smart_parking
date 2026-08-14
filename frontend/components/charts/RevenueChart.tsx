"use client";

import React from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from "recharts";

export const RevenueChart: React.FC = () => {
  const daily = [
    { day: "Mon", revenue: 200 },
    { day: "Tue", revenue: 400 },
    { day: "Wed", revenue: 350 },
    { day: "Thu", revenue: 500 },
    { day: "Fri", revenue: 450 },
    { day: "Sat", revenue: 700 },
    { day: "Sun", revenue: 620 },
  ];

  const methods = [
    { name: "Cash", value: 400 },
    { name: "UPI", value: 800 },
    { name: "Card", value: 600 },
    { name: "Wallet", value: 200 },
  ];

  const COLORS = ["#60A5FA", "#34D399", "#F59E0B", "#EF4444"];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="rounded-2xl bg-white p-4 border border-slate-200 dark:bg-slate-900/60 dark:border-slate-800">
        <h4 className="text-sm text-slate-700 dark:text-slate-400">Daily Revenue</h4>
        <div style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={daily}>
              <XAxis dataKey="day" stroke="#94A3B8" />
              <YAxis stroke="#94A3B8" />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#60A5FA" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl bg-slate-900/60 p-4 border border-slate-800">
        <h4 className="text-sm text-slate-400">Payment Method Distribution</h4>
        <div style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={methods} dataKey="value" nameKey="name" outerRadius={70} fill="#8884d8">
                {methods.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default RevenueChart;
