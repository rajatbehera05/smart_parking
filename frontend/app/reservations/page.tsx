import { AppShell } from "@/components/layout/app-shell";
import { ReservationManagement } from "@/components/reservations/reservation-management";

export default function ReservationsPage() {
  return (
    <AppShell>
      <ReservationManagement />
    </AppShell>
  );
}
