import { Clock3, CreditCard, Landmark, ParkingCircle, ShieldCheck, Users } from "lucide-react";
import { motion } from "framer-motion";

const cards = [
  { title: "Total Vehicles Today", value: "248", detail: "Entries and exits tracked", icon: Users },
  { title: "Currently Parked", value: "84", detail: "Active sessions", icon: ParkingCircle },
  { title: "Vehicles Exited", value: "132", detail: "Completed stays", icon: Landmark },
  { title: "Reserved Vehicles", value: "17", detail: "Confirmed reservations", icon: ShieldCheck },
  { title: "VIP Vehicles", value: "9", detail: "Priority access", icon: CreditCard },
  { title: "Avg. Parking Duration", value: "1h 42m", detail: "Across all zones", icon: Clock3 },
];

export function StatisticsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: index * 0.04 }}
            className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-4 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">{card.title}</p>
              <div className="rounded-xl bg-cyan-500/10 p-2 text-cyan-400">
                <Icon className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-4 text-3xl font-semibold tracking-tight text-white">{card.value}</p>
            <p className="mt-2 text-sm text-slate-500">{card.detail}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
