import type { UserStatus } from "./types";

const statusStyles: Record<UserStatus, string> = {
  Active: "border-emerald-500/20 bg-emerald-500/10 text-emerald-300",
  Inactive: "border-slate-500/20 bg-slate-500/10 text-slate-300",
  Suspended: "border-rose-500/20 bg-rose-500/10 text-rose-300",
};

export function StatusBadge({ status }: { status: UserStatus }) {
  return <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${statusStyles[status]}`}>{status}</span>;
}
