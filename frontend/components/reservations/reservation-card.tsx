import { motion } from "framer-motion";
import { CalendarDays, Clock3, MapPin, UserRound } from "lucide-react";
import type { ReservationRecord } from "@/components/reservations/types";
import { ReservationStatusBadge } from "@/components/reservations/reservation-status-badge";

type ReservationCardProps = {
  reservation: ReservationRecord;
  onSelect: (reservation: ReservationRecord) => void;
};

export function ReservationCard({ reservation, onSelect }: ReservationCardProps) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -3, scale: 1.01 }}
      onClick={() => onSelect(reservation)}
      className="w-full rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-colors hover:border-slate-300 dark:border-slate-800/70 dark:bg-slate-900/70 dark:hover:border-cyan-400/40"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">{reservation.customerName}</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{reservation.vehicleNumber}</p>
        </div>
        <ReservationStatusBadge status={reservation.status} />
      </div>

      <div className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-indigo-600 dark:text-cyan-400" />
          <span>{reservation.reservationDate}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock3 className="h-4 w-4 text-indigo-600 dark:text-cyan-400" />
          <span>{reservation.arrivalTime} • {reservation.duration}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-indigo-600 dark:text-cyan-400" />
          <span>{reservation.parkingZone} • {reservation.reservedSlot}</span>
        </div>
        <div className="flex items-center gap-2">
          <UserRound className="h-4 w-4 text-indigo-600 dark:text-cyan-400" />
          <span>{reservation.phoneNumber}</span>
        </div>
      </div>
    </motion.button>
  );
}
