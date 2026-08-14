"use client";

import { Search, SlidersHorizontal } from "lucide-react";

interface SensorFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  typeFilter: string;
  onTypeFilterChange: (value: string) => void;
  floorFilter: string;
  onFloorFilterChange: (value: string) => void;
  zoneFilter: string;
  onZoneFilterChange: (value: string) => void;
}

export function SensorFilters({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  typeFilter,
  onTypeFilterChange,
  floorFilter,
  onFloorFilterChange,
  zoneFilter,
  onZoneFilterChange
}: SensorFiltersProps) {
  
  const selectClass = "h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 text-slate-700 text-xs px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all cursor-pointer dark:border-slate-800 dark:bg-slate-900/60 dark:hover:bg-slate-900 dark:hover:border-slate-700 dark:text-slate-200 dark:focus:ring-cyan-500/20 dark:focus:border-cyan-500";

  return (
    <div className="flex flex-col gap-4 p-4 rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40 dark:backdrop-blur-md">
      <div className="flex flex-col lg:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by Sensor ID, Slot ID or ESP32 Mac..."
            className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-200 bg-white focus:bg-white text-slate-900 text-xs placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all dark:border-slate-800 dark:bg-slate-950/40 dark:focus:bg-slate-950/60 dark:text-slate-200 dark:placeholder:text-slate-500 dark:focus:ring-cyan-500/20 dark:focus:border-cyan-500"
          />
        </div>

        {/* Dropdowns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 shrink-0">
          {/* Status */}
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            className={selectClass}
          >
            <option value="All" className="bg-white text-slate-700 dark:bg-slate-950 dark:text-slate-300">All Statuses</option>
            <option value="Online" className="bg-white text-slate-700 dark:bg-slate-950 dark:text-slate-300">Online</option>
            <option value="Offline" className="bg-white text-slate-700 dark:bg-slate-950 dark:text-slate-300">Offline</option>
            <option value="Warning" className="bg-white text-slate-700 dark:bg-slate-950 dark:text-slate-300">Warning</option>
            <option value="Updating" className="bg-white text-slate-700 dark:bg-slate-950 dark:text-slate-300">Updating</option>
            <option value="Maintenance" className="bg-slate-950 text-slate-300">Maintenance</option>
          </select>

          {/* Type */}
          <select
            value={typeFilter}
            onChange={(e) => onTypeFilterChange(e.target.value)}
            className={selectClass}
          >
            <option value="All" className="bg-slate-950 text-slate-300">All Types</option>
            <option value="Ultrasonic" className="bg-slate-950 text-slate-300">Ultrasonic</option>
            <option value="Geomagnetic" className="bg-slate-950 text-slate-300">Geomagnetic</option>
            <option value="Camera" className="bg-slate-950 text-slate-300">Camera</option>
          </select>

          {/* Floor */}
          <select
            value={floorFilter}
            onChange={(e) => onFloorFilterChange(e.target.value)}
            className={selectClass}
          >
            <option value="All" className="bg-slate-950 text-slate-300">All Floors</option>
            <option value="Floor 1" className="bg-slate-950 text-slate-300">Floor 1</option>
            <option value="Floor 2" className="bg-slate-950 text-slate-300">Floor 2</option>
            <option value="Floor 3" className="bg-slate-950 text-slate-300">Floor 3</option>
          </select>

          {/* Zone */}
          <select
            value={zoneFilter}
            onChange={(e) => onZoneFilterChange(e.target.value)}
            className={selectClass}
          >
            <option value="All" className="bg-slate-950 text-slate-300">All Zones</option>
            <option value="Zone A" className="bg-slate-950 text-slate-300">Zone A</option>
            <option value="Zone B" className="bg-slate-950 text-slate-300">Zone B</option>
            <option value="Zone C" className="bg-slate-950 text-slate-300">Zone C</option>
            <option value="Zone D" className="bg-slate-950 text-slate-300">Zone D</option>
            <option value="Zone E" className="bg-slate-950 text-slate-300">Zone E</option>
          </select>
        </div>
      </div>
    </div>
  );
}
