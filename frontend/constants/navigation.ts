import {
  LayoutDashboard,
  CarFront,
  CalendarDays,
  Radio,
  CreditCard,
  ChartColumn,
  Users,
  Settings,
  UserCircle2,
  type LucideIcon,
} from "lucide-react";

export type NavigationItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const navigationItems: NavigationItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/parking-slots", label: "Parking Slots", icon: CarFront },
  { href: "/vehicles", label: "Vehicles", icon: CarFront },
  { href: "/reservations", label: "Reservations", icon: CalendarDays },
  { href: "/sensors", label: "Sensors", icon: Radio },
  { href: "/payments", label: "Payments", icon: CreditCard },
  { href: "/reports", label: "Reports", icon: ChartColumn },
  { href: "/users", label: "Users", icon: Users },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/profile", label: "Profile", icon: UserCircle2 },
];
