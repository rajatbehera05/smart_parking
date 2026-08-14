"use client";

import { useMemo, useState } from "react";
import { ParkingCard, type ParkingSlot } from "@/components/parking/parking-card";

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

type ParkingGridProps = {
  onSelectSlot: (slot: ParkingSlot) => void;
  selectedSlotId?: string;
};

export function ParkingGrid({ onSelectSlot, selectedSlotId }: ParkingGridProps) {
  const [selectedSlot, setSelectedSlot] = useState<string | undefined>(selectedSlotId);

  const groupedZones = useMemo(() => {
    return ["Zone A", "Zone B", "Zone C"].map((zone) => ({
      zone,
      items: slots.filter((slot) => slot.zone === zone),
    }));
  }, []);

  return (
    <div className="space-y-6">
      {groupedZones.map((group) => (
        <div key={group.zone}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-300">{group.zone}</h3>
            <p className="text-sm text-slate-500">{group.items.length} slots</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {group.items.map((slot) => (
              <ParkingCard
                key={slot.id}
                slot={slot}
                selected={selectedSlot === slot.id}
                onSelect={(nextSlot) => {
                  setSelectedSlot(nextSlot.id);
                  onSelectSlot(nextSlot);
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
