"use client";

import React from "react";
import { Payment, PaymentMethod } from "./types";
import { motion } from "framer-motion";

export const PaymentModal: React.FC<{ open: boolean; onClose: () => void; onCreate: (p: Partial<Payment>) => void }> = ({ open, onClose, onCreate }) => {
  const [vehicle, setVehicle] = React.useState("");
  const [customer, setCustomer] = React.useState("");
  const [slot, setSlot] = React.useState("");
  const [method, setMethod] = React.useState("UPI");

  if (!open) return null;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-lg font-semibold mb-4">Create Payment</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input value={vehicle} onChange={(e) => setVehicle(e.target.value)} placeholder="Vehicle Number" className="p-2 rounded-md bg-slate-800/50" />
          <input value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder="Customer Name" className="p-2 rounded-md bg-slate-800/50" />
          <input value={slot} onChange={(e) => setSlot(e.target.value)} placeholder="Parking Slot" className="p-2 rounded-md bg-slate-800/50" />
          <select value={method} onChange={(e) => setMethod(e.target.value)} className="p-2 rounded-md bg-slate-800/50">
            <option>UPI</option>
            <option>Cash</option>
            <option>Credit Card</option>
            <option>Debit Card</option>
            <option>Wallet</option>
          </select>
        </div>
        <div className="mt-4 flex gap-2 justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded-md bg-slate-800/50">Cancel</button>
          <button onClick={() => onCreate({ vehicleNumber: vehicle, customerName: customer, parkingSlot: slot, paymentMethod: method as PaymentMethod })} className="px-4 py-2 rounded-md bg-emerald-600">Process Payment</button>
        </div>
      </div>
    </motion.div>
  );
};

export default PaymentModal;
