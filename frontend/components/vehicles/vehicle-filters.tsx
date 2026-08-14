export function VehicleFilters() {
  return (
    <div className="grid gap-3 rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 md:grid-cols-2 xl:grid-cols-4">
      <label className="text-sm text-slate-300">
        <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-slate-500">Vehicle Type</span>
        <select className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-200 outline-none">
          <option>All Types</option>
          <option>EV</option>
          <option>Sedan</option>
          <option>SUV</option>
          <option>Van</option>
        </select>
      </label>
      <label className="text-sm text-slate-300">
        <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-slate-500">Parking Status</span>
        <select className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-200 outline-none">
          <option>All Statuses</option>
          <option>Parked</option>
          <option>Exited</option>
          <option>Reserved</option>
          <option>Waiting</option>
        </select>
      </label>
      <label className="text-sm text-slate-300">
        <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-slate-500">Payment Status</span>
        <select className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-200 outline-none">
          <option>All Payments</option>
          <option>Paid</option>
          <option>Pending</option>
          <option>Failed</option>
        </select>
      </label>
      <label className="text-sm text-slate-300">
        <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-slate-500">Entry Date</span>
        <input type="date" className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-200 outline-none" />
      </label>
    </div>
  );
}
