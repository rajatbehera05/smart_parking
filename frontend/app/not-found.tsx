"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFoundPage() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden">
      {/* Top Header/Navbar */}
      <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between p-4 md:p-6">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
            <span className="font-mono text-base font-bold">P</span>
          </div>
          <span className="font-bold tracking-tight text-slate-800 dark:text-slate-100 text-base leading-none">
            ParkFlow
          </span>
        </Link>
        <ThemeToggle />
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center z-10">
        {/* Ambient background glow spots */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/5 -z-10" />
        
        {/* 404 Parking Obstruction SVG Illustration */}
        <div className="relative w-full max-w-[380px] aspect-[4/3] mb-6 flex justify-center items-center">
          <svg viewBox="0 0 380 240" className="w-full h-auto text-indigo-600 dark:text-indigo-400">
            {/* Parking space line border */}
            <rect x="60" y="40" width="260" height="160" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="8 6" className="opacity-30" />
            
            {/* The 404 text shaped like parking lanes */}
            <motion.text
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 0.15 }}
              transition={{ duration: 0.8 }}
              x="50%"
              y="150"
              textAnchor="middle"
              className="font-mono text-8xl font-black fill-slate-500 dark:fill-slate-400 opacity-20"
            >
              404
            </motion.text>

            {/* Warning Sign */}
            <g transform="translate(160, 45)">
              <polygon points="30,0 60,50 0,50" fill="#f59e0b" />
              <text x="30" y="42" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="bold">!</text>
            </g>

            {/* Diagonal parking barriers blocking the space */}
            <line x1="80" y1="170" x2="300" y2="170" stroke="#f59e0b" strokeWidth="12" strokeLinecap="round" />
            <line x1="80" y1="170" x2="300" y2="170" stroke="#0f172a" strokeWidth="12" strokeLinecap="round" strokeDasharray="16 20" />
            
            {/* Blocked sign board */}
            <rect x="120" y="115" width="140" height="30" fill="#ef4444" rx="4" />
            <text x="190" y="134" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold" letterSpacing="1">
              SLOT OBSTRUCTED
            </text>

            {/* Cones */}
            <g transform="translate(90, 160)">
              <polygon points="12,0 20,0 26,30 6,30" fill="#f97316" />
              <rect x="0" y="30" width="32" height="4" fill="#f97316" rx="1" />
              <polygon points="14,10 18,10 20,20 12,20" fill="#ffffff" />
            </g>

            <g transform="translate(260, 160)">
              <polygon points="12,0 20,0 26,30 6,30" fill="#f97316" />
              <rect x="0" y="30" width="32" height="4" fill="#f97316" rx="1" />
              <polygon points="14,10 18,10 20,20 12,20" fill="#ffffff" />
            </g>
          </svg>
        </div>

        {/* Text descriptions */}
        <div className="space-y-3 max-w-md">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            Page Not Found
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            The zone or gateway node you are attempting to access is either inactive, decommissioned, or does not exist.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8 w-full max-w-xs">
          <Link
            href="/dashboard"
            className={cn(
              buttonVariants({ variant: "default" }),
              "w-full rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 py-2 h-10 transition-all active:scale-[0.98] font-semibold dark:bg-indigo-500 dark:hover:bg-indigo-400 flex items-center justify-center gap-2"
            )}
          >
            <Home className="h-4 w-4" />
            <span>Go Home</span>
          </Link>
          
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="w-full rounded-xl border-slate-200 bg-white/60 text-slate-800 py-2 h-10 transition-all active:scale-[0.98] font-semibold dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-200 dark:hover:bg-slate-900 flex items-center justify-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Go Back</span>
          </Button>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="p-4 text-center text-xs text-slate-400 dark:text-slate-600">
        &copy; {new Date().getFullYear()} ParkFlow IoT Systems. All rights reserved.
      </footer>
    </div>
  );
}
