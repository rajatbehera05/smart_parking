import { cn } from "@/lib/utils";

type StatusType = "Online" | "Offline" | "Warning" | "Updating" | "Maintenance";
type SourceType = "Live Hardware" | "Simulation";

type SensorStatusBadgeProps = {
  status: StatusType;
  source?: SourceType;
  className?: string;
};

const statusStyles: Record<StatusType, string> = {
  Online: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  Offline: "border-rose-500/30 bg-rose-500/10 text-rose-300",
  Warning: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  Updating: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
  Maintenance: "border-slate-500/30 bg-slate-500/10 text-slate-300",
};

const sourceStyles: Record<SourceType, string> = {
  "Live Hardware": "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
  Simulation: "border-violet-500/30 bg-violet-500/10 text-violet-300",
};

export function SensorStatusBadge({ status, source, className }: SensorStatusBadgeProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <span className={cn("rounded-full border px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.2em]", statusStyles[status], className)}>
        {status}
      </span>
      {source ? <span className={cn("rounded-full border px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.2em]", sourceStyles[source])}>{source}</span> : null}
    </div>
  );
}
