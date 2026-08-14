"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function UserModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    employeeId: "",
    password: "",
    confirmPassword: "",
    role: "Parking Staff",
    department: "Operations",
    status: "Active",
  });

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} className="w-full max-w-2xl rounded-3xl border border-slate-800 bg-slate-950/95 p-6 shadow-2xl shadow-black/40">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Create User</p>
              <h3 className="mt-2 text-2xl font-semibold text-white">Add a new team member</h3>
            </div>
            <Button variant="ghost" size="icon-sm" onClick={onClose} className="text-slate-400 hover:bg-slate-800 hover:text-white">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              ["Full Name", "name", "text"],
              ["Email", "email", "email"],
              ["Phone Number", "phone", "text"],
              ["Employee ID", "employeeId", "text"],
              ["Password", "password", "password"],
              ["Confirm Password", "confirmPassword", "password"],
            ].map(([label, key, type]) => (
              <label key={key} className="space-y-2 text-sm text-slate-300">
                <span>{label}</span>
                <input
                  type={type as string}
                  value={form[key as keyof typeof form] as string}
                  onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))}
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2.5 text-sm text-slate-100 outline-none"
                />
              </label>
            ))}
            <label className="space-y-2 text-sm text-slate-300">
              <span>Role</span>
              <select value={form.role} onChange={(event) => setForm((current) => ({ ...current, role: event.target.value }))} className="w-full rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2.5 text-sm text-slate-100">
                <option>Super Admin</option>
                <option>Admin</option>
                <option>Parking Manager</option>
                <option>Parking Staff</option>
                <option>Security Guard</option>
                <option>Maintenance Staff</option>
              </select>
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              <span>Department</span>
              <select value={form.department} onChange={(event) => setForm((current) => ({ ...current, department: event.target.value }))} className="w-full rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2.5 text-sm text-slate-100">
                <option>Operations</option>
                <option>IT</option>
                <option>Front Desk</option>
                <option>Security</option>
                <option>Facilities</option>
              </select>
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              <span>Status</span>
              <select value={form.status} onChange={(event) => setForm((current) => ({ ...current, status: event.target.value }))} className="w-full rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2.5 text-sm text-slate-100">
                <option>Active</option>
                <option>Inactive</option>
                <option>Suspended</option>
              </select>
            </label>
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button variant="outline" onClick={onClose} className="border-slate-700 bg-slate-900/70 text-slate-100 hover:bg-slate-800">
              Cancel
            </Button>
            <Button className="bg-cyan-500 text-slate-950 hover:bg-cyan-400">Create User</Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
