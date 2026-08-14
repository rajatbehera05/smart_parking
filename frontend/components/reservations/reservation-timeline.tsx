import { Clock3, Sparkles } from "lucide-react";
import type { ReservationRecord } from "@/components/reservations/types";

type ReservationTimelineProps = {
  reservations: ReservationRecord[];
};

export function ReservationTimeline({ reservations }: ReservationTimelineProps) {
  return (
    <div className="rounded-[24px] border border-slate-800/70 bg-slate-900/70 p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-white">Upcoming Timeline</p>
          <p className="text-sm text-slate-400">Chronological view of scheduled arrivals.</p>
        </div>
        <div className="rounded-full bg-violet-500/10 p-2 text-violet-400">
          <Clock3 className="h-4 w-4" />
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {reservations.filter((reservation) => reservation.status === "Upcoming" || reservation.status === "Active").map((reservation) => (
          <div key={reservation.id} className="flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-950/70 p-3">
            <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between gap-3">
                <p className="font-medium text-white">{reservation.customerName}</p>
                <span className="text-sm text-slate-400">{reservation.arrivalTime}</span>
              </div>
              <p className="mt-1 text-sm text-slate-400">{reservation.vehicleNumber} • {reservation.reservedSlot} • {reservation.parkingZone}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-500">{reservation.reservationDate}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
