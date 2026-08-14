"use client";

import React from "react";

export const ReportFilters: React.FC = () => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/60 dark:backdrop-blur">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-slate-900 dark:text-slate-300">Filters</p>
          <div className="flex flex-wrap gap-2">
            <button className="rounded-full border border-slate-300 bg-white text-slate-700 px-4 py-2 text-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-slate-900">Last 7 days</button>
            <button className="rounded-full border border-slate-300 bg-white text-slate-700 px-4 py-2 text-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-slate-900">Month</button>
            <button className="rounded-full border border-slate-300 bg-white text-slate-700 px-4 py-2 text-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-slate-900">Year</button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <label className="flex flex-col gap-2 text-sm text-slate-700 dark:text-slate-300">
            Report type
            <select className="rounded-2xl border border-slate-300 bg-white text-slate-900 px-3 py-2 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-100 dark:focus:border-cyan-400">
              <option>All reports</option>
              <option>Revenue</option>
              <option>Occupancy</option>
              <option>Sensor</option>
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm text-slate-700 dark:text-slate-300">
            Status
            <select className="rounded-2xl border border-slate-300 bg-white text-slate-900 px-3 py-2 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-100 dark:focus:border-cyan-400">
              <option>All statuses</option>
              <option>Ready</option>
              <option>Processing</option>
              <option>Failed</option>
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm text-slate-700 dark:text-slate-300">
            Export
            <select className="rounded-2xl border border-slate-300 bg-white text-slate-900 px-3 py-2 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-100 dark:focus:border-cyan-400">
              <option>PDF</option>
              <option>CSV</option>
              <option>XLSX</option>
            </select>
          </label>
        </div>
      </div>
    </div>
  );
};

export default ReportFilters;
