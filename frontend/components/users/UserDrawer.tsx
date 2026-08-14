"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, LockKeyhole, ShieldOff, Trash2, UserRoundPen, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PermissionKey, UserRecord } from "./types";
import { RoleBadge } from "./RoleBadge";
import { StatusBadge } from "./StatusBadge";

export function UserDrawer({ user, open, onClose }: { user: UserRecord | null; open: boolean; onClose: () => void }) {
  if (!user) return null;

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm" onClick={onClose} />
          <motion.aside
            initial={{ x: 320, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 320, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-xl flex-col border-l border-slate-800 bg-slate-950/95 p-6 shadow-2xl shadow-black/40"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">User Details</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">{user.name}</h3>
              </div>
              <Button variant="ghost" size="icon-sm" onClick={onClose} className="text-slate-400 hover:bg-slate-800 hover:text-white">
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-violet-600 text-lg font-semibold text-white">
                  {user.avatar}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-lg font-semibold text-white">{user.name}</p>
                    <StatusBadge status={user.status} />
                  </div>
                  <p className="mt-1 text-sm text-slate-400">{user.email}</p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  ["Phone", user.phone],
                  ["Employee ID", user.employeeId],
                  ["Role", <RoleBadge role={user.role} key="role" />],
                  ["Department", user.department],
                  ["Date Joined", user.dateJoined],
                  ["Last Login", user.lastLogin],
                ].map(([label, value], index) => (
                  <div key={`${label}-${index}`} className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p>
                    <div className="mt-2 text-sm text-slate-200">{value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
              <div className="flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 text-cyan-300" />
                <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-200">Assigned Permissions</h4>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {(Object.keys(user.permissions) as PermissionKey[]).map((permission) => (
                  <span key={permission} className="rounded-full border border-slate-700 bg-slate-950/70 px-2.5 py-1 text-xs text-slate-300">
                    {permission}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Button className="bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25">
                <UserRoundPen className="mr-2 h-4 w-4" /> Edit User
              </Button>
              <Button variant="outline" className="border-slate-700 bg-slate-900/70 text-slate-100 hover:bg-slate-800">
                <LockKeyhole className="mr-2 h-4 w-4" /> Reset Password
              </Button>
              <Button variant="outline" className="border-amber-500/20 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20">
                <ShieldOff className="mr-2 h-4 w-4" /> Disable User
              </Button>
              <Button variant="destructive" className="bg-rose-500/10 text-rose-300 hover:bg-rose-500/20">
                <Trash2 className="mr-2 h-4 w-4" /> Delete User
              </Button>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
