import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/parking/status-badge";
import type { ParkingSlot } from "@/components/parking/parking-card";

type ParkingTableProps = {
  slots: ParkingSlot[];
};

export function ParkingTable({ slots }: ParkingTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800/80 dark:bg-slate-950/60">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm text-slate-700 dark:text-slate-300">
          <thead className="bg-slate-100 text-xs uppercase tracking-[0.24em] text-slate-600 dark:bg-slate-900/80 dark:text-slate-500">
            <tr>
              <th className="px-4 py-3">Slot</th>
              <th className="px-4 py-3">Zone</th>
              <th className="px-4 py-3">Floor</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Vehicle</th>
              <th className="px-4 py-3">Sensor</th>
              <th className="px-4 py-3">Last Updated</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {slots.map((slot) => (
              <tr key={slot.id} className="border-t border-slate-200 text-sm dark:border-slate-800/70">
                <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{slot.id}</td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{slot.zone}</td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{slot.floor}</td>
                <td className="px-4 py-3"><StatusBadge status={slot.status} /></td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{slot.vehicleNumber ?? "—"}</td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{slot.sensorId}</td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{slot.lastUpdated}</td>
                <td className="px-4 py-3">
                  <Button size="sm" variant="outline" className="border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-slate-800">
                    View
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
