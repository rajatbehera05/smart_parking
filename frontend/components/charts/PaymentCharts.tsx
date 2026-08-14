"use client";

import React from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

const methods = [
  { name: 'Cash', value: 300 },
  { name: 'UPI', value: 800 },
  { name: 'Card', value: 600 },
  { name: 'Wallet', value: 200 },
];

export const PaymentCharts: React.FC = () => {
  const COLORS = ["#60A5FA", "#34D399", "#F59E0B", "#EF4444"];
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="rounded-2xl bg-white p-4 border border-slate-200 dark:bg-slate-900/60 dark:border-slate-800">
        <h4 className="text-sm text-slate-700 dark:text-slate-400">Payment Method Distribution</h4>
        <div style={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={methods} dataKey="value" nameKey="name" outerRadius={70}>
                {methods.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-4 border border-slate-200 dark:bg-slate-900/60 dark:border-slate-800">
        <h4 className="text-sm text-slate-700 dark:text-slate-400">Daily Transactions</h4>
        <div style={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={methods}>
              <XAxis dataKey="name" stroke="#94A3B8" />
              <YAxis stroke="#94A3B8" />
              <Tooltip />
              <Bar dataKey="value" fill="#60A5FA" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default PaymentCharts;
