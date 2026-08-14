"use client";

import { motion } from "framer-motion";
import { ShieldCheck, UserCog, Users, UserRoundCheck, UserRoundX } from "lucide-react";
import type { UserRecord } from "./types";

const metricIcons = {
  total: Users,
  active: UserRoundCheck,
  admin: ShieldCheck,
  staff: UserCog,
  security: ShieldCheck,
  inactive: UserRoundX,
};

export function StatisticsCards({ users }: { users: UserRecord[] }) {
  const metrics = [
    { key: "total", label: "Total Users", value: users.length, icon: metricIcons.total },
    { key: "active", label: "Active Users", value: users.filter((user) => user.status === "Active").length, icon: metricIcons.active },
    { key: "admin", label: "Administrators", value: users.filter((user) => user.role === "Admin" || user.role === "Super Admin").length, icon: metricIcons.admin },
    { key: "staff", label: "Parking Staff", value: users.filter((user) => user.role === "Parking Staff" || user.role === "Parking Manager").length, icon: metricIcons.staff },
    { key: "security", label: "Security Staff", value: users.filter((user) => user.role === "Security Guard").length, icon: metricIcons.security },
    { key: "inactive", label: "Inactive Users", value: users.filter((user) => user.status === "Inactive").length, icon: metricIcons.inactive },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        return (
          <motion.div
            key={metric.key}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
            className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-5 shadow-lg shadow-slate-950/20"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">{metric.label}</p>
                <p className="mt-2 text-3xl font-semibold text-white">{metric.value}</p>
              </div>
              <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-3 text-cyan-300">
                <Icon className="h-5 w-5" />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
