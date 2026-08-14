"use client";

import React from "react";
import { PaymentMethod } from "./types";
import { CreditCard, CreditCard as CardIcon, Smartphone, Wallet } from "lucide-react";

const IconFor = (m: PaymentMethod) => {
  switch (m) {
    case "Cash":
      return <span className="text-sm">₹</span>;
    case "UPI":
      return <Smartphone className="w-4 h-4" />;
    case "Credit Card":
      return <CardIcon className="w-4 h-4" />;
    case "Debit Card":
      return <CreditCard className="w-4 h-4" />;
    case "Wallet":
      return <Wallet className="w-4 h-4" />;
  }
};

export const PaymentMethodBadge: React.FC<{ method: PaymentMethod }> = ({ method }) => {
  return (
    <div className="inline-flex items-center gap-2 px-2 py-1 rounded-md bg-slate-700 text-sm text-slate-100">
      {IconFor(method)} <span className="text-sm">{method}</span>
    </div>
  );
};

export default PaymentMethodBadge;
