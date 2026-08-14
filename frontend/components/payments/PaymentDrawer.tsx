"use client";

import React from "react";
import { Payment } from "./types";
import { motion } from "framer-motion";
import PaymentStatusBadge from "./PaymentStatusBadge";
import PaymentMethodBadge from "./PaymentMethodBadge";

export const PaymentDrawer: React.FC<{ payment?: Payment; open: boolean; onClose: () => void }> = ({ payment, open, onClose }) => {
  if (!payment) return null;
  return (
    <motion.aside
      initial={{ x: "100%" }}
      animate={{ x: open ? 0 : "100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed right-0 top-0 h-full w-full sm:w-96 bg-slate-900 border-l border-slate-800 p-6 z-50"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Payment Details</h3>
        <button onClick={onClose} className="text-slate-400">Close</button>
      </div>

      <div className="space-y-3 text-sm text-slate-200">
        <div className="grid grid-cols-2 gap-2">
          <div className="text-slate-400">Payment ID</div>
          <div>{payment.id}</div>
          <div className="text-slate-400">Transaction ID</div>
          <div>{payment.transactionId}</div>
          <div className="text-slate-400">Customer</div>
          <div>{payment.customerName}</div>
          <div className="text-slate-400">Vehicle</div>
          <div>{payment.vehicleNumber}</div>
          <div className="text-slate-400">Parking Slot</div>
          <div>{payment.parkingSlot}</div>
          <div className="text-slate-400">Entry Time</div>
          <div>{new Date(payment.entryTime).toLocaleString()}</div>
          <div className="text-slate-400">Exit Time</div>
          <div>{payment.exitTime ? new Date(payment.exitTime).toLocaleString() : "-"}</div>
          <div className="text-slate-400">Duration</div>
          <div>{payment.durationMinutes ?? "-"} minutes</div>
          <div className="text-slate-400">Total Amount</div>
          <div>₹{payment.amount.toFixed(2)}</div>
          <div className="text-slate-400">Tax</div>
          <div>₹{payment.tax.toFixed(2)}</div>
          <div className="text-slate-400">Discount</div>
          <div>₹{payment.discount.toFixed(2)}</div>
          <div className="text-slate-400">Payment Method</div>
          <div><PaymentMethodBadge method={payment.paymentMethod} /></div>
          <div className="text-slate-400">Payment Status</div>
          <div><PaymentStatusBadge status={payment.status} /></div>
          <div className="text-slate-400">Date & Time</div>
          <div>{new Date(payment.transactionDate).toLocaleString()}</div>
          <div className="text-slate-400">Receipt</div>
          <div>{payment.receiptNumber ?? "-"}</div>
        </div>

        <div className="pt-4 flex gap-2">
          <button className="flex-1 bg-slate-800/60 py-2 rounded-md">Download Receipt</button>
          <button className="flex-1 bg-slate-800/60 py-2 rounded-md">Print</button>
          <button className="flex-1 bg-red-700 py-2 rounded-md">Refund</button>
        </div>
      </div>
    </motion.aside>
  );
};

export default PaymentDrawer;
