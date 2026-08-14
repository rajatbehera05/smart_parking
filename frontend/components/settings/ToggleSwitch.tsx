"use client";

import { motion } from "framer-motion";

export function ToggleSwitch({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  return (
    <button type="button" onClick={onChange} className="relative inline-flex h-6 w-11 items-center rounded-full border border-slate-700 bg-slate-800/80 transition-colors">
      <motion.span layout initial={false} animate={{ x: enabled ? 20 : 2 }} className="block h-5 w-5 rounded-full bg-cyan-400 shadow-sm" />
    </button>
  );
}
