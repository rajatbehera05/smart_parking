import { Search } from "lucide-react";

export function VehicleSearch() {
  return (
    <div className="flex items-center gap-2 rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-sm text-slate-400">
      <Search className="h-4 w-4 text-cyan-400" />
      <input className="w-full bg-transparent outline-none placeholder:text-slate-500" placeholder="Search by vehicle, owner, or slot" />
    </div>
  );
}
