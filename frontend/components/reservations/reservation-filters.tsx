import { CalendarDays, CreditCard, MapPin, Tags } from "lucide-react";
import type { PaymentStatus, ReservationStatus } from "@/components/reservations/types";

type ReservationFiltersProps = {
  filters: {
    status: ReservationStatus | "All";
    paymentStatus: PaymentStatus | "All";
    parkingZone: string;
    reservationDate: string;
  };
  onFilterChange: (key: string, value: string) => void;
};

export function ReservationFilters({ filters, onFilterChange }: ReservationFiltersProps) {
  return (
    <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300">
        <Tags className="h-4 w-4 text-indigo-600 dark:text-cyan-400" />
        <select value={filters.status} onChange={(event) => onFilterChange("status", event.target.value)} className="w-full bg-transparent outline-none">
          <option value="All">All status</option>
          <option value="Active">Active</option>
          <option value="Upcoming">Upcoming</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
          <option value="Expired">Expired</option>
        </select>
      </label>

      <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300">
        <CreditCard className="h-4 w-4 text-indigo-600 dark:text-cyan-400" />
        <select value={filters.paymentStatus} onChange={(event) => onFilterChange("paymentStatus", event.target.value)} className="w-full bg-transparent outline-none">
          <option value="All">All payments</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
          <option value="Failed">Failed</option>
        </select>
      </label>

      <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300">
        <MapPin className="h-4 w-4 text-indigo-600 dark:text-cyan-400" />
        <select value={filters.parkingZone} onChange={(event) => onFilterChange("parkingZone", event.target.value)} className="w-full bg-transparent outline-none">
          <option value="All">All zones</option>
          <option value="North Deck">North Deck</option>
          <option value="South Deck">South Deck</option>
          <option value="Executive Floor">Executive Floor</option>
          <option value="West Lot">West Lot</option>
        </select>
      </label>

      <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300">
        <CalendarDays className="h-4 w-4 text-indigo-600 dark:text-cyan-400" />
        <input type="date" value={filters.reservationDate} onChange={(event) => onFilterChange("reservationDate", event.target.value)} className="w-full bg-transparent outline-none" />
      </label>
    </div>
  );
}
