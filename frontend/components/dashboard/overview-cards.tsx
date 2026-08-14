import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CarFront, Clock3, CircleDollarSign, Radio } from "lucide-react";

const stats = [
  {
    title: "Occupancy",
    value: "78%",
    description: "Live utilization across active zones",
    icon: CarFront,
  },
  {
    title: "Reservations",
    value: "142",
    description: "Upcoming confirmed bookings",
    icon: Clock3,
  },
  {
    title: "Revenue",
    value: "$18.2k",
    description: "Rolling 24-hour payments",
    icon: CircleDollarSign,
  },
  {
    title: "Sensors",
    value: "98.4%",
    description: "Healthy connected devices",
    icon: Radio,
  },
];

export function OverviewCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-300">{stat.title}</CardTitle>
              <div className="rounded-full bg-cyan-500/10 p-2 text-cyan-400">
                <Icon className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold">{stat.value}</div>
              <CardDescription className="mt-2">{stat.description}</CardDescription>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
