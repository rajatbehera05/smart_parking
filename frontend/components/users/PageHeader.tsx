"use client";

import { motion } from "framer-motion";
import { Plus, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PageHeader({
  title,
  breadcrumb,
  onAddUser,
}: {
  title: string;
  breadcrumb: string[];
  onAddUser: () => void;
}) {
  return (
    <motion.header initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <nav className="text-sm text-slate-400">{breadcrumb.join(" / ")}</nav>
        <h1 className="mt-1 text-3xl font-semibold text-white">{title}</h1>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="outline" className="border-slate-700 bg-slate-900/70 text-slate-100 hover:bg-slate-800">
          <Upload className="mr-2 h-4 w-4" /> Export Users
        </Button>
        <Button onClick={onAddUser} className="bg-cyan-500 text-slate-950 hover:bg-cyan-400">
          <Plus className="mr-2 h-4 w-4" /> Add User
        </Button>
      </div>
    </motion.header>
  );
}
