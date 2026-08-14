"use client";

import { motion } from "framer-motion";
import { MoreHorizontal, UserRoundPen } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { UserRecord } from "./types";
import { RoleBadge } from "./RoleBadge";
import { StatusBadge } from "./StatusBadge";

export function UserTable({ users, onSelectUser }: { users: UserRecord[]; onSelectUser: (user: UserRecord) => void }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm text-foreground">
          <thead className="bg-secondary text-xs uppercase tracking-[0.24em] text-muted-foreground dark:bg-slate-900/80">
            <tr>
              <th className="px-4 py-4">Profile</th>
              <th className="px-4 py-4">Name</th>
              <th className="px-4 py-4">Email</th>
              <th className="px-4 py-4">Phone</th>
              <th className="px-4 py-4">Employee ID</th>
              <th className="px-4 py-4">Role</th>
              <th className="px-4 py-4">Department</th>
              <th className="px-4 py-4">Status</th>
              <th className="px-4 py-4">Last Login</th>
              <th className="px-4 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {users.map((user, index) => (
              <motion.tr
                key={user.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                className={`${index % 2 === 0 ? "bg-transparent" : "bg-muted/50"} transition-colors hover:bg-muted/30`}
              >
                <td className="px-4 py-4">
                  <button onClick={() => onSelectUser(user)} className="flex items-center gap-3 text-left">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-purple-600 text-sm font-semibold text-white">
                      {user.avatar}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.department}</p>
                    </div>
                  </button>
                </td>
                <td className="px-4 py-4">
                  <div className="font-medium text-foreground">{user.name}</div>
                </td>
                <td className="px-4 py-4 text-muted-foreground">{user.email}</td>
                <td className="px-4 py-4 text-muted-foreground">{user.phone}</td>
                <td className="px-4 py-4 text-muted-foreground">{user.employeeId}</td>
                <td className="px-4 py-4"><RoleBadge role={user.role} /></td>
                <td className="px-4 py-4 text-muted-foreground">{user.department}</td>
                <td className="px-4 py-4"><StatusBadge status={user.status} /></td>
                <td className="px-4 py-4 text-muted-foreground">{user.lastLogin}</td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon-sm" onClick={() => onSelectUser(user)} className="text-muted-foreground hover:bg-secondary hover:text-foreground dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white">
                      <UserRoundPen className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon-sm" className="text-muted-foreground hover:bg-secondary hover:text-foreground dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
