"use client";

import React from "react";

export const PaymentFilters: React.FC<{
  onFilter: (f: { q?: string; status?: string; method?: string }) => void;
}> = ({ onFilter }) => {
  return (
    <div className="rounded-2xl bg-slate-800/50 p-3 border border-slate-700 mb-4">
      <div className="flex flex-col sm:flex-row gap-2">
        <input placeholder="Search payments..." className="flex-1 p-2 rounded-md bg-slate-900/40" onChange={(e) => onFilter({ q: e.target.value })} />
        <select onChange={(e) => onFilter({ status: e.target.value })} className="p-2 rounded-md bg-slate-900/40">
          <option value="">All Status</option>
          <option>Paid</option>
          <option>Pending</option>
          <option>Failed</option>
          <option>Refunded</option>
        </select>
        <select onChange={(e) => onFilter({ method: e.target.value })} className="p-2 rounded-md bg-slate-900/40">
          <option value="">All Methods</option>
          <option>Cash</option>
          <option>UPI</option>
          <option>Credit Card</option>
          <option>Debit Card</option>
          <option>Wallet</option>
        </select>
      </div>
    </div>
  );
};

export default PaymentFilters;
