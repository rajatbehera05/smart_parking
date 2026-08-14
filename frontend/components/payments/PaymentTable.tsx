"use client";

import React from "react";
import { Payment } from "./types";
import PaymentStatusBadge from "./PaymentStatusBadge";
import PaymentMethodBadge from "./PaymentMethodBadge";
import { motion } from "framer-motion";

interface Props {
  data: Payment[];
  onView: (p: Payment) => void;
}

export const PaymentTable: React.FC<Props> = ({ data, onView }) => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl bg-white p-4 border border-slate-200 dark:bg-slate-900/60 dark:border-slate-800">
      <div className="overflow-x-auto">
        <table className="w-full text-sm table-auto">
          <thead className="text-slate-700 text-left dark:text-slate-400">
            <tr>
              <th className="p-2">Payment ID</th>
              <th className="p-2">Vehicle</th>
              <th className="p-2">Customer</th>
              <th className="p-2">Slot</th>
              <th className="p-2">Entry</th>
              <th className="p-2">Exit</th>
              <th className="p-2">Duration</th>
              <th className="p-2">Amount</th>
              <th className="p-2">Method</th>
              <th className="p-2">Status</th>
              <th className="p-2">Date</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((p) => (
              <tr key={p.id} className="border-t border-slate-200 dark:border-slate-800">
                <td className="p-2 text-slate-900 dark:text-slate-200">{p.id}</td>
                <td className="p-2 text-slate-700 dark:text-slate-300">{p.vehicleNumber}</td>
                <td className="p-2 text-slate-700 dark:text-slate-300">{p.customerName}</td>
                <td className="p-2 text-slate-700 dark:text-slate-300">{p.parkingSlot}</td>
                <td className="p-2 text-slate-700 dark:text-slate-300">{new Date(p.entryTime).toLocaleString()}</td>
                <td className="p-2 text-slate-700 dark:text-slate-300">{p.exitTime ? new Date(p.exitTime).toLocaleString() : "-"}</td>
                <td className="p-2 text-slate-700 dark:text-slate-300">{p.durationMinutes ?? "-"}m</td>
                <td className="p-2 text-slate-700 dark:text-slate-300">₹{p.amount.toFixed(2)}</td>
                <td className="p-2"><PaymentMethodBadge method={p.paymentMethod} /></td>
                <td className="p-2"><PaymentStatusBadge status={p.status} /></td>
                <td className="p-2 text-slate-700 dark:text-slate-300">{new Date(p.transactionDate).toLocaleString()}</td>
                <td className="p-2">
                  <button onClick={() => onView(p)} className="text-sm px-2 py-1 rounded-md bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:bg-slate-700">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default PaymentTable;
