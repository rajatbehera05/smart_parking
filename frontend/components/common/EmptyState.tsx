"use client";

import * as React from "react";
import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export function EmptyState({
  title = "You're all caught up!",
  description = "No new system alerts, notifications, or parking updates detected.",
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full flex flex-col items-center justify-center p-8 text-center rounded-2xl border border-slate-200/80 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.05)] dark:border-slate-800/60 dark:bg-slate-900/30 min-h-[300px]"
    >
      {/* SVG Illustration Container */}
      <div className="relative mb-6">
        <svg
          viewBox="0 0 200 150"
          className="w-40 h-auto text-indigo-500/20 dark:text-indigo-400/10"
          fill="none"
        >
          {/* Inbox Box shape */}
          <path
            d="M40 70 L60 110 L140 110 L160 70"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M30 60 L170 60"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="4 4"
          />
          {/* Glowing float circular bubbles */}
          <circle cx="60" cy="40" r="6" className="text-indigo-500/40 animate-pulse fill-current" />
          <circle cx="140" cy="50" r="4" className="text-cyan-500/40 animate-pulse fill-current" />
        </svg>

        {/* Pulsing check mark icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.1, 1] }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="absolute inset-0 flex items-center justify-center text-emerald-500"
        >
          <div className="p-3 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 border border-emerald-500/20 shadow-lg shadow-emerald-500/10">
            <CheckCircle className="h-8 w-8" />
          </div>
        </motion.div>
      </div>

      <h4 className="text-base font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
        {title}
      </h4>
      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mt-1.5 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}

export default EmptyState;
