import { AppShell } from "@/components/layout/app-shell";
import { VehicleManagement } from "@/components/vehicles/vehicle-management";

export default function VehiclesPage() {
  return (
    <AppShell>
      <VehicleManagement />
    </AppShell>
  );
}
