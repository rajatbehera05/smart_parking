"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, LayoutGrid, List, Search, SlidersHorizontal } from "lucide-react";
import { PageHeader } from "@/components/parking/page-header";
import { ParkingGrid } from "@/components/parking/parking-grid";
import { ParkingTable } from "@/components/parking/parking-table";
import { SlotDetailsDrawer } from "@/components/parking/slot-details-drawer";
import { SlotFilters } from "@/components/parking/slot-filters";
import { Button } from "@/components/ui/button";
import type { ParkingSlot } from "@/components/parking/parking-card";

const statCards = [
  { title: "Total Slots", value: "128", detail: "Across all zones" },
  { title: "Available", value: "74", detail: "Ready for entry" },
  { title: "Occupied", value: "36", detail: "Active vehicles" },
  { title: "Reserved", value: "12", detail: "Confirmed bookings" },
  { title: "Maintenance", value: "6", detail: "Under review" },
];

const slots: ParkingSlot[] = [
  { id: "A1", zone: "Zone A", floor: "Floor 1", sensorId: "S-101", status: "Available", lastUpdated: "2m ago" },
  { id: "A2", zone: "Zone A", floor: "Floor 1", sensorId: "S-102", status: "Occupied", vehicleNumber: "ABC-1024", entryTime: "08:45", reservationStatus: "None", lastUpdated: "1m ago", vehicleType: "EV" },
  { id: "A3", zone: "Zone A", floor: "Floor 1", sensorId: "S-103", status: "Reserved", vehicleNumber: "XYZ-771", reservationStatus: "Confirmed", lastUpdated: "5m ago", vehicleType: "Sedan" },
  { id: "A4", zone: "Zone A", floor: "Floor 1", sensorId: "S-104", status: "Available", lastUpdated: "4m ago" },
  { id: "A5", zone: "Zone A", floor: "Floor 1", sensorId: "S-105", status: "Maintenance", lastUpdated: "12m ago" },
  { id: "A6", zone: "Zone A", floor: "Floor 1", sensorId: "S-106", status: "Occupied", vehicleNumber: "KLM-220", entryTime: "09:10", reservationStatus: "None", lastUpdated: "3m ago", vehicleType: "SUV" },
  { id: "B1", zone: "Zone B", floor: "Floor 2", sensorId: "S-201", status: "Available", lastUpdated: "2m ago" },
  { id: "B2", zone: "Zone B", floor: "Floor 2", sensorId: "S-202", status: "Reserved", vehicleNumber: "QWE-345", reservationStatus: "Confirmed", lastUpdated: "7m ago", vehicleType: "Van" },
  { id: "B3", zone: "Zone B", floor: "Floor 2", sensorId: "S-203", status: "Occupied", vehicleNumber: "PQR-899", entryTime: "08:30", reservationStatus: "None", lastUpdated: "30s ago", vehicleType: "EV" },
  { id: "B4", zone: "Zone B", floor: "Floor 2", sensorId: "S-204", status: "Available", lastUpdated: "6m ago" },
  { id: "B5", zone: "Zone B", floor: "Floor 2", sensorId: "S-205", status: "Maintenance", lastUpdated: "18m ago" },
  { id: "B6", zone: "Zone B", floor: "Floor 2", sensorId: "S-206", status: "Occupied", vehicleNumber: "MNO-414", entryTime: "09:45", reservationStatus: "None", lastUpdated: "4m ago", vehicleType: "Sedan" },
  { id: "C1", zone: "Zone C", floor: "Floor 3", sensorId: "S-301", status: "Available", lastUpdated: "1m ago" },
  { id: "C2", zone: "Zone C", floor: "Floor 3", sensorId: "S-302", status: "Reserved", vehicleNumber: "TUV-612", reservationStatus: "Pending", lastUpdated: "10m ago", vehicleType: "SUV" },
  { id: "C3", zone: "Zone C", floor: "Floor 3", sensorId: "S-303", status: "Occupied", vehicleNumber: "IJK-774", entryTime: "08:15", reservationStatus: "None", lastUpdated: "2m ago", vehicleType: "EV" },
  { id: "C4", zone: "Zone C", floor: "Floor 3", sensorId: "S-304", status: "Available", lastUpdated: "3m ago" },
  { id: "C5", zone: "Zone C", floor: "Floor 3", sensorId: "S-305", status: "Maintenance", lastUpdated: "22m ago" },
  { id: "C6", zone: "Zone C", floor: "Floor 3", sensorId: "S-306", status: "Occupied", vehicleNumber: "VWX-567", entryTime: "09:55", reservationStatus: "None", lastUpdated: "5m ago", vehicleType: "Van" },
];

export function ParkingManagement() {
  const [selectedSlot, setSelectedSlot] = useState<ParkingSlot | null>(slots[0]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

  const selectedSlotId = useMemo(() => selectedSlot?.id ?? null, [selectedSlot]);

  return (
    <div className="space-y-6">
      <PageHeader />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {statCards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: index * 0.04 }}
            className="rounded-2xl border border-slate-800/80 bg-[#0c1220] p-4 backdrop-blur-xl shadow-md"
          >
            <p className="text-sm text-slate-400">{card.title}</p>
            <p className="mt-3 text-3xl font-bold tracking-tight text-white font-mono">{card.value}</p>
            <p className="mt-2 text-xs text-slate-400">{card.detail}</p>
          </motion.div>
        ))}
      </div>

      <div className="rounded-3xl border border-slate-800/80 bg-[#0c1220] p-4 shadow-xl backdrop-blur-xl sm:p-6">
        <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#080d1a] px-3.5 py-2 text-sm text-slate-400">
            <Search className="h-4 w-4 text-cyan-400" />
            <span>Search by slot number or vehicle number</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="border-slate-800 bg-[#080d1a] text-slate-200 hover:bg-slate-800 text-xs">
              <SlidersHorizontal className="mr-2 h-4 w-4 text-cyan-400" />
              Filters
            </Button>
            <div className="flex rounded-xl border border-slate-800 bg-[#080d1a] p-1">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                className={viewMode === "grid" ? "bg-blue-600 text-white hover:bg-blue-500 text-xs" : "text-slate-400 hover:bg-slate-800 text-xs"}
                onClick={() => setViewMode("grid")}
              >
                <LayoutGrid className="mr-1.5 h-3.5 w-3.5" /> Grid
              </Button>
              <Button
                variant={viewMode === "table" ? "default" : "ghost"}
                className={viewMode === "table" ? "bg-blue-600 text-white hover:bg-blue-500 text-xs" : "text-slate-400 hover:bg-slate-800 text-xs"}
                onClick={() => setViewMode("table")}
              >
                <List className="mr-1.5 h-3.5 w-3.5" /> Table
              </Button>
            </div>
          </div>
        </div>

        <SlotFilters />

        <div className="mt-5">
          {viewMode === "grid" ? (
            <ParkingGrid
              onSelectSlot={(slot) => {
                setSelectedSlot(slot);
                setDrawerOpen(true);
              }}
              selectedSlotId={selectedSlotId ?? undefined}
            />
          ) : (
            <ParkingTable slots={slots} />
          )}
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-slate-800/80 pt-4 sm:flex-row sm:items-center sm:justify-between font-mono text-xs text-slate-400">
          <div>Showing 18 of 18 slots</div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="border-slate-800 bg-[#080d1a] text-slate-200 hover:bg-slate-800">
              <ArrowLeft className="mr-1.5 h-3.5 w-3.5" /> Previous
            </Button>
            <span className="rounded-lg border border-slate-800 bg-[#080d1a] px-3 py-1 text-slate-300">Page 1 of 1</span>
            <Button variant="outline" size="sm" className="border-slate-800 bg-[#080d1a] text-slate-200 hover:bg-slate-800">
              Next <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>

      <SlotDetailsDrawer slot={selectedSlot} open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
}

export default ParkingManagement;
