import { cn } from "@/lib/utils";

type ParkingStatus = "Parked" | "Exited" | "Reserved" | "Waiting";
type PaymentStatus = "Paid" | "Pending" | "Failed";

type StatusBadgeProps = {
  kind: "parking" | "payment";
  value: ParkingStatus | PaymentStatus;
  className?: string;
};

const parkingStyles: Record<ParkingStatus, string> = {
  Parked: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  Exited: "border-slate-500/30 bg-slate-500/10 text-slate-300",
  Reserved: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  Waiting: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
};

const paymentStyles: Record<PaymentStatus, string> = {
  Paid: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  Pending: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  Failed: "border-rose-500/30 bg-rose-500/10 text-rose-300",
};

export function StatusBadge({ kind, value, className }: StatusBadgeProps) {
  const styles = kind === "parking" ? parkingStyles[value as ParkingStatus] : paymentStyles[value as PaymentStatus];

  return (
    <span className={cn("rounded-full border px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.2em]", styles, className)}>
      {value}
    </span>
  );
}
