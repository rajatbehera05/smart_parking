"use client";

import React from "react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import ReportCards from "@/components/reports/ReportCards";
import ReportFilters from "@/components/reports/ReportFilters";
import ReportTable from "@/components/reports/ReportTable";
import RevenueCharts from "@/components/charts/RevenueCharts";
import OccupancyCharts from "@/components/charts/OccupancyCharts";
import VehicleCharts from "@/components/charts/VehicleCharts";
import PaymentCharts from "@/components/charts/PaymentCharts";

export default function ReportsPage() {
  return (
    <AppShell>
      <div className="space-y-6 p-4 sm:p-6 lg:p-8">
        <PageHeader title="Reports & Analytics" description="Interactive insights for revenue, occupancy, and sensor performance." />

        <ReportFilters />
        <ReportCards />

        <section className="space-y-6">
          <RevenueCharts />
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            <OccupancyCharts />
            <VehicleCharts />
          </div>
          <PaymentCharts />
        </section>

        <ReportTable />
      </div>
    </AppShell>
  );
}
