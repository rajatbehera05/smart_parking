"use client";

import React from "react";
import { payments } from "./mockData";

export const TransactionTimeline: React.FC = () => {
  return (
    <div className="rounded-2xl bg-slate-900/60 p-4 border border-slate-800">
      <h4 className="text-sm text-slate-400 mb-3">Recent Transactions</h4>
      <ul className="space-y-3 text-sm text-slate-200">
        {payments.slice(0, 6).map((p) => (
          <li key={p.id} className="flex items-start gap-3">
            <div className="w-2 h-2 rounded-full mt-2 bg-emerald-400" />
            <div>
              <div className="font-medium">{p.customerName} — ₹{p.amount}</div>
              <div className="text-slate-400 text-xs">{p.transactionId} • {new Date(p.transactionDate).toLocaleString()}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TransactionTimeline;
