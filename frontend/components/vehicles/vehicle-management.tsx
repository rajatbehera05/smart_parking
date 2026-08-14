"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AddVehicleModal } from "@/components/modals/add-vehicle-modal";
import { PageHeader } from "@/components/vehicles/page-header";
import { StatisticsCards } from "@/components/vehicles/statistics-cards";
import { VehicleDetailsDrawer } from "@/components/vehicles/vehicle-details-drawer";
import { VehicleFilters } from "@/components/vehicles/vehicle-filters";
import { VehicleSearch } from "@/components/vehicles/vehicle-search";
import { VehicleTable, type VehicleRecord } from "@/components/vehicles/vehicle-table";

const vehicles: VehicleRecord[] = [
  {
    vehicleNumber: "ABC-1024",
    ownerName: "Alicia Patel",
    vehicleType: "EV",
    assignedSlot: "A2",
    entryTime: "08:45",
    expectedExit: "18:30",
    parkingDuration: "1h 42m",
    parkingStatus: "Parked",
    paymentStatus: "Paid",
    phoneNumber: "+1 555 0102",
    paymentAmount: "$8.50",
    paymentMethod: "Card",
    exitTime: "—",
    parkingHistory: ["Entry via Gate North", "Validated at 08:45", "Payment cleared at 09:10"],
  },
  {
    vehicleNumber: "XYZ-771",
    ownerName: "Marcus Reed",
    vehicleType: "Sedan",
    assignedSlot: "A3",
    entryTime: "09:05",
    expectedExit: "17:15",
    parkingDuration: "43m",
    parkingStatus: "Reserved",
    paymentStatus: "Pending",
    phoneNumber: "+1 555 0148",
    paymentAmount: "$5.00",
    paymentMethod: "Wallet",
    exitTime: "—",
    parkingHistory: ["Reservation confirmed", "Awaiting entry validation"],
  },
  {
    vehicleNumber: "KLM-220",
    ownerName: "Nia Brooks",
    vehicleType: "SUV",
    assignedSlot: "A6",
    entryTime: "07:30",
    expectedExit: "21:00",
    parkingDuration: "2h 10m",
    parkingStatus: "Parked",
    paymentStatus: "Paid",
    phoneNumber: "+1 555 0160",
    paymentAmount: "$15.00",
    paymentMethod: "Card",
    exitTime: "—",
    parkingHistory: ["Entry logged", "Premium parking applied"],
  },
  {
    vehicleNumber: "PQR-899",
    ownerName: "Darren Cole",
    vehicleType: "EV",
    assignedSlot: "B3",
    entryTime: "08:30",
    expectedExit: "16:00",
    parkingDuration: "1h 18m",
    parkingStatus: "Exited",
    paymentStatus: "Paid",
    phoneNumber: "+1 555 0193",
    paymentAmount: "$9.20",
    paymentMethod: "Card",
    exitTime: "16:00",
    parkingHistory: ["Exited at 16:00", "Receipt generated"],
  },
  {
    vehicleNumber: "VWX-567",
    ownerName: "Sofia King",
    vehicleType: "Van",
    assignedSlot: "C6",
    entryTime: "09:55",
    expectedExit: "19:20",
    parkingDuration: "35m",
    parkingStatus: "Waiting",
    paymentStatus: "Pending",
    phoneNumber: "+1 555 0184",
    paymentAmount: "$6.50",
    paymentMethod: "Cash",
    exitTime: "—",
    parkingHistory: ["Awaiting confirmation", "Pending gate release"],
  },
];

export function VehicleManagement() {
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleRecord | null>(vehicles[0]);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader />
      <StatisticsCards />

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }} className="rounded-[28px] border border-slate-800/80 bg-slate-900/70 p-4 shadow-[0_16px_60px_rgba(2,6,23,0.4)] backdrop-blur-xl sm:p-6">
        <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <VehicleSearch />
          <div className="flex items-center gap-2">
            <Button variant="outline" className="border-slate-800 bg-slate-950/60 text-slate-200 hover:bg-slate-800" onClick={() => setModalOpen(true)}>
              Add Vehicle
            </Button>
          </div>
        </div>

        <VehicleFilters />

        <div className="mt-5">
          <VehicleTable
            vehicles={vehicles}
            onSelectVehicle={(vehicle) => {
              setSelectedVehicle(vehicle);
              setDetailsOpen(true);
            }}
          />
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-slate-800/70 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-slate-500">Showing 5 of 5 vehicles</div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="border-slate-800 bg-slate-950/60 text-slate-200 hover:bg-slate-800">
              <ArrowLeft className="mr-2 h-4 w-4" /> Previous
            </Button>
            <span className="rounded-full border border-slate-800 bg-slate-950/60 px-3 py-1.5 text-sm text-slate-300">Page 1 of 1</span>
            <Button variant="outline" className="border-slate-800 bg-slate-950/60 text-slate-200 hover:bg-slate-800">
              Next <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </motion.div>

      <VehicleDetailsDrawer vehicle={selectedVehicle} open={detailsOpen} onClose={() => setDetailsOpen(false)} />
      <AddVehicleModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
