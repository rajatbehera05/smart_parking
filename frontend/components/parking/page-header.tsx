import { BadgePlus, Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PageHeader() {
  return (
    <div className="rounded-3xl border border-slate-800/80 bg-[#0c1220] p-6 shadow-xl backdrop-blur-xl">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-mono font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Parking Operations
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-white font-mono uppercase">
            Parking Slot Management
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Monitor capacity, occupancy, reservations, and maintenance in real time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#080d1a] px-3.5 py-2 text-sm text-slate-400">
            <Search className="h-4 w-4 text-cyan-400" />
            <span>Search by slot or vehicle</span>
          </div>
          <Button variant="outline" className="border-slate-800 bg-[#080d1a] text-slate-200 hover:bg-slate-800 text-xs">
            <SlidersHorizontal className="mr-2 h-4 w-4 text-cyan-400" />
            Filters
          </Button>
          <Button className="bg-blue-600 text-white hover:bg-blue-500 text-xs font-semibold shadow-md">
            <BadgePlus className="mr-1.5 h-4 w-4" />
            Add Parking Slot
          </Button>
        </div>
      </div>
    </div>
  );
}

export default PageHeader;
