import { cn } from "@/lib/utils";

type StatusBadgeProps = {
  status: "Available" | "Occupied" | "Reserved" | "Maintenance" | "Selected";
  className?: string;
};

const statusMap: Record<StatusBadgeProps["status"], string> = {
  Available: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
  Occupied: "bg-rose-500/10 text-rose-300 border-rose-500/30",
  Reserved: "bg-amber-500/10 text-amber-300 border-amber-500/30",
  Maintenance: "bg-slate-500/10 text-slate-300 border-slate-500/30",
  Selected: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span className={cn("rounded-full border px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.2em]", statusMap[status], className)}>
      {status}
    </span>
  );
}
