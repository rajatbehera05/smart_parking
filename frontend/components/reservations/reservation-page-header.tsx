import { BadgePlus, Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

type ReservationPageHeaderProps = {
  searchValue: string;
  onSearchChange: (value: string) => void;
  onOpenFilters: () => void;
  onOpenModal: () => void;
};

export function ReservationPageHeader({ searchValue, onSearchChange, onOpenFilters, onOpenModal }: ReservationPageHeaderProps) {
  return (
    <div className="rounded-[28px] border border-slate-800/80 bg-slate-900/70 p-6 shadow-[0_16px_60px_rgba(2,6,23,0.4)] backdrop-blur-xl">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-400">Operations</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">Reservation Management</h2>
          <p className="mt-3 text-sm text-slate-400">Monitor bookings, payment health, view occupancy, and manage the complete reservation pipeline from one workspace.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-sm text-slate-400">
            <Search className="h-4 w-4 text-cyan-400" />
            <input value={searchValue} onChange={(event) => onSearchChange(event.target.value)} placeholder="Search reservation" className="w-44 bg-transparent outline-none placeholder:text-slate-500" />
          </label>
          <Button variant="outline" className="border-slate-800 bg-slate-950/60 text-slate-200 hover:bg-slate-800" onClick={onOpenFilters}>
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button className="bg-cyan-500 text-slate-950 hover:bg-cyan-400" onClick={onOpenModal}>
            <BadgePlus className="mr-2 h-4 w-4" />
            Create Reservation
          </Button>
        </div>
      </div>
    </div>
  );
}
