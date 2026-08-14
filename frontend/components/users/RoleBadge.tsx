import { motion } from "framer-motion";
import type { UserRole } from "./types";

const roleStyles: Record<UserRole, string> = {
  "Super Admin": "border-cyan-500/25 bg-cyan-500/10 text-cyan-300",
  Admin: "border-violet-500/25 bg-violet-500/10 text-violet-300",
  "Parking Manager": "border-emerald-500/25 bg-emerald-500/10 text-emerald-300",
  "Parking Staff": "border-blue-500/25 bg-blue-500/10 text-blue-300",
  "Security Guard": "border-amber-500/25 bg-amber-500/10 text-amber-300",
  "Maintenance Staff": "border-fuchsia-500/25 bg-fuchsia-500/10 text-fuchsia-300",
};

export function RoleBadge({ role }: { role: UserRole }) {
  return (
    <motion.span
      whileHover={{ scale: 1.03 }}
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${roleStyles[role]}`}
    >
      {role}
    </motion.span>
  );
}
