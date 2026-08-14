import { CalendarDays, Sparkles } from "lucide-react";
import type { ReservationRecord } from "@/components/reservations/types";

type ReservationCalendarProps = {
  reservations: ReservationRecord[];
};

export function ReservationCalendar({ reservations }: ReservationCalendarProps) {
  const occupancy = [79, 81, 74, 86, 91, 76, 84];

  return (
    <div className="rounded-[24px] border border-slate-800/70 bg-slate-900/70 p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-white">Reservation Calendar</p>
          <p className="text-sm text-slate-400">Daily, weekly, and monthly occupancy snapshots.</p>
        </div>
        <div className="rounded-full bg-cyan-500/10 p-2 text-cyan-400">
          <CalendarDays className="h-4 w-4" />
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Daily reservations</p>
          <p className="mt-2 text-2xl font-semibold text-white">{reservations.filter((item) => item.status === "Active" || item.status === "Upcoming").length}</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Weekly reservations</p>
          <p className="mt-2 text-2xl font-semibold text-white">24</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Monthly occupancy</p>
          <p className="mt-2 text-2xl font-semibold text-white">87%</p>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
        <div className="flex items-center justify-between text-sm text-slate-400">
          <span>Slot occupancy trend</span>
          <span className="flex items-center gap-2 text-cyan-300"><Sparkles className="h-4 w-4" /> Peak at 91%</span>
        </div>
        <div className="mt-4 flex items-end gap-2">
          {occupancy.map((value, index) => (
            <div key={`${value}-${index}`} className="flex-1 rounded-t-xl bg-gradient-to-t from-cyan-500/80 to-cyan-300/40" style={{ height: `${value}px` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
