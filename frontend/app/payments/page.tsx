"use client";

import { AppShell } from "@/components/layout/app-shell";
import PageHeader from "@/components/common/PageHeader";
import { StatisticsCards } from "@/components/cards/StatisticsCards";
import PaymentTable from "@/components/payments/PaymentTable";
import { payments } from "@/components/payments/mockData";
import { useState } from "react";
import { Payment } from "@/components/payments/types";
import PaymentDrawer from "@/components/payments/PaymentDrawer";
import PaymentModal from "@/components/payments/PaymentModal";
import PaymentFilters from "@/components/payments/PaymentFilters";
import RevenueChart from "@/components/charts/RevenueChart";
import TransactionTimeline from "@/components/payments/TransactionTimeline";

export default function PaymentsPage() {
  const [selected, setSelected] = useState<Payment | undefined>(undefined);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const handleView = (p: Payment) => {
    setSelected(p);
    setDrawerOpen(true);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          title="Payment Management"
          breadcrumb={["Dashboard", "Payments"]}
          actions={<div className="flex gap-2"><button className="px-3 py-2 rounded-md bg-slate-800">Export</button><button onClick={() => setModalOpen(true)} className="px-3 py-2 rounded-md bg-emerald-600">Add Payment</button></div>}
        />

        <StatisticsCards />

        <PaymentFilters onFilter={() => {}} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <PaymentTable data={payments} onView={handleView} />
          </div>
          <div>
            <RevenueChart />
            <div className="mt-4">
              <TransactionTimeline />
            </div>
          </div>
        </div>

        <PaymentDrawer payment={selected} open={drawerOpen} onClose={() => setDrawerOpen(false)} />
        <PaymentModal open={modalOpen} onClose={() => setModalOpen(false)} onCreate={() => { setModalOpen(false); }} />
      </div>
    </AppShell>
  );
}
