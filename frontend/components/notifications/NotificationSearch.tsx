"use client";

import * as React from "react";
import { Search, X } from "lucide-react";

interface NotificationSearchProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

export function NotificationSearch({
  value,
  onChange,
  placeholder = "Search by title, user, vehicle or category...",
}: NotificationSearchProps) {
  const handleClear = () => {
    onChange("");
  };

  return (
    <div className="relative w-full">
      <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400 dark:text-slate-500">
        <Search className="h-4 w-4" />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 bg-white/50 py-2 pl-9 pr-9 text-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/20 focus-visible:border-indigo-500 transition-all dark:border-slate-800 dark:bg-slate-950/40 dark:placeholder:text-slate-500"
      />
      {value && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

export default NotificationSearch;
