"use client";

import React from "react";
import { stats } from "@/components/payments/mockData";
import { motion } from "framer-motion";

const statList = [
  { label: "Revenue Today", value: stats.totalRevenueToday, key: "today" },
  { label: "Revenue This Month", value: stats.totalRevenueMonth, key: "month" },
  { label: "Total Transactions", value: stats.totalTransactions, key: "tx" },
  { label: "Pending Payments", value: stats.pendingPayments, key: "pending" },
  { label: "Successful Payments", value: stats.successfulPayments, key: "success" },
  { label: "Failed Payments", value: stats.failedPayments, key: "failed" },
];

export const StatisticsCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
      {statList.map((s) => (
        <motion.div
          key={s.key}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-slate-800/60 p-4 border border-slate-700"
        >
          <div className="text-sm text-slate-400">{s.label}</div>
          <div className="text-2xl font-semibold text-white mt-2">{s.value}</div>
        </motion.div>
      ))}
    </div>
  );
};

export default StatisticsCards;
