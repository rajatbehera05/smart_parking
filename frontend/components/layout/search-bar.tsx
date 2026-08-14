import { Search } from "lucide-react";

export function SearchBar() {
  return (
    <label className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 shadow-sm md:flex">
      <Search className="h-4 w-4" />
      <input
        type="text"
        placeholder="Search assets"
        className="w-40 bg-transparent text-slate-800 outline-none placeholder:text-slate-400"
      />
    </label>
  );
}
