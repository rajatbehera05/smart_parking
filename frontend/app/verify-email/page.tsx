"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthCard } from "@/components/auth/AuthCard";
import { buttonVariants } from "@/components/ui/button";
import { Mail, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

function VerifyEmailInner() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "your-email@company.com";

  return (
    <div className="w-full flex flex-col items-center text-center space-y-6">
      {/* Animated Success Icon */}
      <div className="relative flex items-center justify-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 10, delay: 0.1 }}
          className="h-16 w-16 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center"
        >
          <CheckCircle2 className="h-10 w-10" />
        </motion.div>
        
        {/* Pulsing ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0, scale: 1.4 }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
          className="absolute inset-0 rounded-full border-2 border-emerald-500/25 -z-10"
        />
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Email Verification Sent
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
          We&apos;ve dispatched a security link to verify ownership of <strong className="text-slate-700 dark:text-slate-300">{email}</strong>.
        </p>
      </div>

      {/* Additional visual info */}
      <div className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-950/30 border border-slate-100 dark:border-slate-800 text-left space-y-3">
        <div className="flex gap-2.5 text-xs text-slate-600 dark:text-slate-400">
          <Mail className="h-4 w-4 shrink-0 text-indigo-500" />
          <div>
            <span className="font-semibold block text-slate-800 dark:text-slate-200">Verify your connection</span>
            <span>Click the validation button inside the activation email to finalize credentials registration.</span>
          </div>
        </div>
      </div>

      {/* Continue to Login Button */}
      <div className="w-full">
        <Link
          href="/login"
          className={cn(
            buttonVariants({ variant: "default" }),
            "w-full rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 py-2 h-10 transition-all active:scale-[0.98] font-semibold dark:bg-indigo-500 dark:hover:bg-indigo-400 flex items-center justify-center"
          )}
        >
          Continue to Login
        </Link>
      </div>

      {/* Mock re-send action */}
      <div className="text-center">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Didn&apos;t receive the email?{" "}
          <button
            type="button"
            onClick={() => alert("Verification code has been re-sent!")}
            className="font-bold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
          >
            Re-send Email
          </button>
        </p>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <AuthLayout>
      <AuthCard>
        <React.Suspense fallback={
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
            <p className="text-sm text-slate-500 dark:text-slate-400">Loading verification details...</p>
          </div>
        }>
          <VerifyEmailInner />
        </React.Suspense>
      </AuthCard>
    </AuthLayout>
  );
}
