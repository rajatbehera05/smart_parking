import { cn } from "@/lib/utils";
import type { PaymentStatus, ReservationStatus } from "@/components/reservations/types";

type ReservationStatusBadgeProps = {
  status: ReservationStatus | PaymentStatus;
  variant?: "status" | "payment";
};

const statusStyles: Record<ReservationStatus, string> = {
  Active: "bg-emerald-500/10 text-emerald-300 ring-emerald-500/20",
  Upcoming: "bg-cyan-500/10 text-cyan-300 ring-cyan-500/20",
  Completed: "bg-violet-500/10 text-violet-300 ring-violet-500/20",
  Cancelled: "bg-rose-500/10 text-rose-300 ring-rose-500/20",
  Expired: "bg-amber-500/10 text-amber-300 ring-amber-500/20",
};

const paymentStyles: Record<PaymentStatus, string> = {
  Paid: "bg-emerald-500/10 text-emerald-300 ring-emerald-500/20",
  Pending: "bg-amber-500/10 text-amber-300 ring-amber-500/20",
  Failed: "bg-rose-500/10 text-rose-300 ring-rose-500/20",
};

export function ReservationStatusBadge({ status, variant = "status" }: ReservationStatusBadgeProps) {
  const styles = variant === "payment" ? paymentStyles[status as PaymentStatus] : statusStyles[status as ReservationStatus];

  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset", styles)}>
      {status}
    </span>
  );
}
