"use client";

import { motion } from "framer-motion";
import type { PermissionKey, PermissionType, UserRecord } from "./types";

const permissions: PermissionType[] = ["View", "Create", "Update", "Delete", "Export"];

export function PermissionMatrix({ user }: { user: UserRecord }) {
  const modules = Object.keys(user.permissions) as PermissionKey[];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/70">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm text-slate-300">
          <thead className="border-b border-slate-800 bg-slate-900/80 text-xs uppercase tracking-[0.2em] text-slate-400">
            <tr>
              <th className="px-4 py-3">Module</th>
              {permissions.map((permission) => (
                <th key={permission} className="px-3 py-3 text-center">
                  {permission}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {modules.map((module, index) => (
              <motion.tr key={module} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.03 }} className="border-b border-slate-800/80">
                <td className="px-4 py-3 text-slate-200">{module}</td>
                {permissions.map((permission) => {
                  const hasPermission = user.permissions[module].includes(permission);
                  return (
                    <td key={permission} className="px-3 py-3 text-center">
                      <span className={`rounded-full px-2.5 py-1 text-xs ${hasPermission ? "bg-cyan-500/10 text-cyan-300" : "bg-slate-800/70 text-slate-500"}`}>
                        {hasPermission ? "●" : "—"}
                      </span>
                    </td>
                  );
                })}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
