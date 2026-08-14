"use client";

import React from "react";
import { PaymentStatus } from "./types";

export const PaymentStatusBadge: React.FC<{ status: PaymentStatus }> = ({ status }) => {
  const base = "px-2 py-1 rounded-full text-sm font-medium";
  const map: Record<PaymentStatus, string> = {
    Paid: "bg-emerald-600 text-emerald-50",
    Pending: "bg-amber-600 text-amber-50",
    Failed: "bg-red-600 text-red-50",
    Refunded: "bg-sky-600 text-sky-50",
  };
  return <span className={`${base} ${map[status]}`}>{status}</span>;
};

export default PaymentStatusBadge;
