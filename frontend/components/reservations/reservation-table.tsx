import { Eye, PencilLine, ReceiptText, Trash2, XCircle } from "lucide-react";
import type { ReservationRecord } from "@/components/reservations/types";
import { ReservationStatusBadge } from "@/components/reservations/reservation-status-badge";
import { Button } from "@/components/ui/button";

type ReservationTableProps = {
  reservations: ReservationRecord[];
  onSelectReservation: (reservation: ReservationRecord) => void;
  onAction: (action: string, reservation: ReservationRecord) => void;
};

export function ReservationTable({ reservations, onSelectReservation, onAction }: ReservationTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800/70 dark:bg-slate-900">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm text-slate-700 dark:text-slate-300">
          <thead className="bg-slate-100 text-slate-700 dark:bg-slate-950/80 dark:text-slate-400">
            <tr>
              <th className="px-4 py-3 font-medium">Reservation ID</th>
              <th className="px-4 py-3 font-medium">Vehicle No.</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Phone</th>
              <th className="px-4 py-3 font-medium">Slot</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Time</th>
              <th className="px-4 py-3 font-medium">Duration</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Payment</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((reservation) => (
              <tr key={reservation.id} className="border-t border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800/70 dark:bg-slate-900/50 dark:hover:bg-slate-800/50">
                <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">{reservation.id}</td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{reservation.vehicleNumber}</td>
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{reservation.customerName}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-500">{reservation.email}</p>
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{reservation.phoneNumber}</td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{reservation.reservedSlot}</td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{reservation.reservationDate}</td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{reservation.arrivalTime}</td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{reservation.duration}</td>
                <td className="px-4 py-3">
                  <ReservationStatusBadge status={reservation.status} />
                </td>
                <td className="px-4 py-3">
                  <ReservationStatusBadge status={reservation.paymentStatus} variant="payment" />
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-2">
                    <Button variant="ghost" size="icon-sm" className="text-slate-600 hover:bg-slate-200 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white" onClick={() => onSelectReservation(reservation)}>
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon-sm" className="text-slate-600 hover:bg-slate-200 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white" onClick={() => onAction("edit", reservation)}>
                      <PencilLine className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon-sm" className="text-slate-600 hover:bg-slate-200 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white" onClick={() => onAction("cancel", reservation)}>
                      <XCircle className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon-sm" className="text-slate-600 hover:bg-slate-200 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white" onClick={() => onAction("delete", reservation)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon-sm" className="text-slate-600 hover:bg-slate-200 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white" onClick={() => onAction("receipt", reservation)}>
                      <ReceiptText className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
