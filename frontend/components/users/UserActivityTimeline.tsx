"use client";

import { motion } from "framer-motion";
import { Clock3, KeyRound, LogIn, LogOut, Pencil, Plus, Trash2 } from "lucide-react";
import type { ActivityItem } from "./types";

const icons = {
  login: LogIn,
  logout: LogOut,
  reset: KeyRound,
  update: Pencil,
  create: Plus,
  delete: Trash2,
};

export function UserActivityTimeline({ items }: { items: ActivityItem[] }) {
  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const Icon = icons[item.type];
        return (
          <motion.div key={item.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.04 }} className="flex gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-2 text-cyan-300">
              <Icon className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="font-medium text-slate-100">{item.title}</p>
                <span className="flex items-center gap-1 text-xs text-slate-500">
                  <Clock3 className="h-3.5 w-3.5" /> {item.timestamp}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-400">{item.description}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
