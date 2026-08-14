"use client";

import * as React from "react";
import { Filter, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface FilterState {
  status: "all" | "unread" | "read";
  category: string;
  priority: string;
  date: string;
  sourceModule: string;
}

interface NotificationFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  categories: string[];
  priorities: string[];
  sources: string[];
}

export function NotificationFilters({
  filters,
  onChange,
  categories,
  priorities,
  sources,
}: NotificationFiltersProps) {
  const handleChange = (key: keyof FilterState, value: string) => {
    onChange({
      ...filters,
      [key]: value,
    });
  };

  const handleReset = () => {
    onChange({
      status: "all",
      category: "all",
      priority: "all",
      date: "all",
      sourceModule: "all",
    });
  };

  return (
    <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl border border-slate-200/80 bg-white/50 dark:border-slate-800/80 dark:bg-slate-900/40 backdrop-blur-md">
      
      {/* Label and dropdown selectors */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase tracking-wider">
          <Filter className="h-3.5 w-3.5" />
          <span>Filters</span>
        </div>

        {/* Read / Unread Select */}
        <div className="relative">
          <select
            value={filters.status}
            onChange={(e) => handleChange("status", e.target.value)}
            className="h-8 rounded-lg border border-slate-200 bg-white pl-2.5 pr-8 text-xs font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 appearance-none cursor-pointer"
          >
            <option value="all">All States</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
          </select>
          <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400">
            <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 20 20">
              <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
            </svg>
          </div>
        </div>

        {/* Category Select */}
        <div className="relative">
          <select
            value={filters.category}
            onChange={(e) => handleChange("category", e.target.value)}
            className="h-8 rounded-lg border border-slate-200 bg-white pl-2.5 pr-8 text-xs font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 appearance-none cursor-pointer"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c} className="capitalize">
                {c}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400">
            <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 20 20">
              <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
            </svg>
          </div>
        </div>

        {/* Priority Select */}
        <div className="relative">
          <select
            value={filters.priority}
            onChange={(e) => handleChange("priority", e.target.value)}
            className="h-8 rounded-lg border border-slate-200 bg-white pl-2.5 pr-8 text-xs font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 appearance-none cursor-pointer"
          >
            <option value="all">All Priorities</option>
            {priorities.map((p) => (
              <option key={p} value={p} className="capitalize">
                {p}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400">
            <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 20 20">
              <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
            </svg>
          </div>
        </div>

        {/* Source Module Select */}
        <div className="relative">
          <select
            value={filters.sourceModule}
            onChange={(e) => handleChange("sourceModule", e.target.value)}
            className="h-8 rounded-lg border border-slate-200 bg-white pl-2.5 pr-8 text-xs font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 appearance-none cursor-pointer"
          >
            <option value="all">All Modules</option>
            {sources.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400">
            <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 20 20">
              <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
            </svg>
          </div>
        </div>

        {/* Date Select */}
        <div className="relative">
          <select
            value={filters.date}
            onChange={(e) => handleChange("date", e.target.value)}
            className="h-8 rounded-lg border border-slate-200 bg-white pl-2.5 pr-8 text-xs font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 appearance-none cursor-pointer"
          >
            <option value="all">All Dates</option>
            <option value="today">Today</option>
            <option value="yesterday">Yesterday</option>
            <option value="last_7_days">Last 7 Days</option>
          </select>
          <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400">
            <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 20 20">
              <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
            </svg>
          </div>
        </div>

      </div>

      {/* Reset Button */}
      <Button
        onClick={handleReset}
        variant="ghost"
        className="rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-700 dark:hover:text-slate-200 text-xs font-semibold h-8 px-3 gap-1.5 cursor-pointer ml-auto md:ml-0"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        <span>Reset Filters</span>
      </Button>

    </div>
  );
}

export default NotificationFilters;
