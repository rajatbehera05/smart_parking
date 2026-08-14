import { motion } from "framer-motion";
import { Eye, FileText, PencilLine, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/vehicles/status-badge";

export type VehicleRecord = {
  vehicleNumber: string;
  ownerName: string;
  vehicleType: string;
  assignedSlot: string;
  entryTime: string;
  expectedExit: string;
  parkingDuration: string;
  parkingStatus: "Parked" | "Exited" | "Reserved" | "Waiting";
  paymentStatus: "Paid" | "Pending" | "Failed";
  phoneNumber: string;
  paymentAmount: string;
  paymentMethod: string;
  exitTime: string;
  parkingHistory: string[];
};

type VehicleTableProps = {
  vehicles: VehicleRecord[];
  onSelectVehicle: (vehicle: VehicleRecord) => void;
};

export function VehicleTable({ vehicles, onSelectVehicle }: VehicleTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm text-foreground">
          <thead className="bg-secondary text-xs uppercase tracking-[0.24em] text-muted-foreground dark:bg-slate-900/80">
            <tr>
              <th className="px-4 py-3">Vehicle</th>
              <th className="px-4 py-3">Owner</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Slot</th>
              <th className="px-4 py-3">Entry</th>
              <th className="px-4 py-3">Expected Exit</th>
              <th className="px-4 py-3">Duration</th>
              <th className="px-4 py-3">Parking</th>
              <th className="px-4 py-3">Payment</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {vehicles.map((vehicle, idx) => (
              <motion.tr
                key={vehicle.vehicleNumber}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className={`${idx % 2 === 0 ? "bg-transparent" : "bg-muted/50"} text-sm hover:bg-muted/30 transition-colors`}
              >
                <td className="px-4 py-3 font-semibold text-foreground dark:text-white">{vehicle.vehicleNumber}</td>
                <td className="px-4 py-3 text-muted-foreground">{vehicle.ownerName}</td>
                <td className="px-4 py-3 text-muted-foreground">{vehicle.vehicleType}</td>
                <td className="px-4 py-3 text-muted-foreground">{vehicle.assignedSlot}</td>
                <td className="px-4 py-3 text-muted-foreground">{vehicle.entryTime}</td>
                <td className="px-4 py-3 text-muted-foreground">{vehicle.expectedExit}</td>
                <td className="px-4 py-3 text-muted-foreground">{vehicle.parkingDuration}</td>
                <td className="px-4 py-3"><StatusBadge kind="parking" value={vehicle.parkingStatus} /></td>
                <td className="px-4 py-3"><StatusBadge kind="payment" value={vehicle.paymentStatus} /></td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" className="border-border bg-card text-foreground hover:bg-secondary dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-slate-800" onClick={() => onSelectVehicle(vehicle)}>
                      <Eye className="mr-1 h-3.5 w-3.5" /> View
                    </Button>
                    <Button size="sm" variant="outline" className="border-border bg-card text-foreground hover:bg-secondary dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-slate-800">
                      <PencilLine className="mr-1 h-3.5 w-3.5" /> Edit
                    </Button>
                    <Button size="sm" variant="outline" className="border-border bg-card text-foreground hover:bg-secondary dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-slate-800">
                      <Trash2 className="mr-1 h-3.5 w-3.5" /> Delete
                    </Button>
                    <Button size="sm" variant="outline" className="border-border bg-card text-foreground hover:bg-secondary dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-slate-800">
                      <FileText className="mr-1 h-3.5 w-3.5" /> Receipt
                    </Button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
