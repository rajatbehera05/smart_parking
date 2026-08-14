"use client";

import { motion } from "framer-motion";
import { ArrowRight, UserRound } from "lucide-react";
import type { UserRecord } from "./types";
import { RoleBadge } from "./RoleBadge";
import { StatusBadge } from "./StatusBadge";

export function UserCard({ user, onSelectUser }: { user: UserRecord; onSelectUser: (user: UserRecord) => void }) {
  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.01 }}
      onClick={() => onSelectUser(user)}
      className="w-full rounded-2xl border border-slate-800/80 bg-slate-900/70 p-4 text-left shadow-lg shadow-slate-950/20"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-violet-600 text-sm font-semibold text-white">
            {user.avatar}
          </div>
          <div>
            <p className="font-medium text-slate-100">{user.name}</p>
            <p className="text-sm text-slate-400">{user.employeeId}</p>
          </div>
        </div>
        <StatusBadge status={user.status} />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <RoleBadge role={user.role} />
        <span className="rounded-full border border-slate-700 bg-slate-800/70 px-2.5 py-1 text-xs text-slate-400">{user.department}</span>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm text-slate-400">
        <span>{user.email}</span>
        <div className="flex items-center gap-1 text-cyan-300">
          <UserRound className="h-4 w-4" />
          <ArrowRight className="h-4 w-4" />
        </div>
      </div>
    </motion.button>
  );
}
