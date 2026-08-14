import { BadgePlus, Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PageHeader() {
  return (
    <div className="rounded-[28px] border border-slate-800/80 bg-slate-900/70 p-6 shadow-[0_16px_60px_rgba(2,6,23,0.4)] backdrop-blur-xl">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-400">Fleet & Access</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">Vehicle Management</h2>
          <p className="mt-3 text-sm text-slate-400">Oversee vehicle occupancy, payments, reservations, and access history from a single workspace.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-sm text-slate-400">
            <Search className="h-4 w-4 text-cyan-400" />
            Search vehicle or owner
          </div>
          <Button variant="outline" className="border-slate-800 bg-slate-950/60 text-slate-200 hover:bg-slate-800">
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button className="bg-cyan-500 text-slate-950 hover:bg-cyan-400">
            <BadgePlus className="mr-2 h-4 w-4" />
            Add Vehicle
          </Button>
        </div>
      </div>
    </div>
  );
}
