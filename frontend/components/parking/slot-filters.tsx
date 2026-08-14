const zones = ["All Zones", "Zone A", "Zone B", "Zone C"];
const floors = ["All Floors", "Floor 1", "Floor 2", "Floor 3"];
const statuses = ["All Statuses", "Available", "Occupied", "Reserved", "Maintenance"];
const vehicleTypes = ["All Vehicles", "EV", "Sedan", "SUV", "Van"];

export function SlotFilters() {
  return (
    <div className="grid gap-3 rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 md:grid-cols-2 xl:grid-cols-4">
      <label className="text-sm text-slate-300">
        <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-slate-500">Zone</span>
        <select className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-200 outline-none">
          {zones.map((zone) => (
            <option key={zone} value={zone}>
              {zone}
            </option>
          ))}
        </select>
      </label>
      <label className="text-sm text-slate-300">
        <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-slate-500">Floor</span>
        <select className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-200 outline-none">
          {floors.map((floor) => (
            <option key={floor} value={floor}>
              {floor}
            </option>
          ))}
        </select>
      </label>
      <label className="text-sm text-slate-300">
        <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-slate-500">Status</span>
        <select className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-200 outline-none">
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </label>
      <label className="text-sm text-slate-300">
        <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-slate-500">Vehicle Type</span>
        <select className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-200 outline-none">
          {vehicleTypes.map((vehicleType) => (
            <option key={vehicleType} value={vehicleType}>
              {vehicleType}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
