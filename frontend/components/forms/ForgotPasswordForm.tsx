"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { LoadingButton } from "@/components/common/LoadingButton";
import { AlertCircle, MailOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const forgotPasswordSchema = z.object({
  email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export function ForgotPasswordForm() {
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [successMsg, setSuccessMsg] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [submittedEmail, setSubmittedEmail] = React.useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: ForgotPasswordFormValues) => {
    setIsLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    setSubmittedEmail(data.email);

    // Simulate sending email api
    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (data.email === "unknown@parkflow.com") {
      setIsLoading(false);
      setErrorMsg("This email address is not registered in our parking database.");
    } else {
      setIsLoading(false);
      setSuccessMsg("Reset link dispatched successfully!");
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col space-y-2 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Forgot password?
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Enter your registered email and we&apos;ll send you recovery instructions
        </p>
      </div>

      <AnimatePresence mode="wait">
        {errorMsg && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {successMsg ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center text-center p-6 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl space-y-4"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <MailOpen className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">Check your inbox</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              We&apos;ve dispatched a password reset link to <strong className="text-slate-700 dark:text-slate-300">{submittedEmail}</strong>. Please check your emails.
            </p>
          </div>
          <div className="pt-2 w-full">
            <Link href="/login" className="block text-center text-xs font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300">
              Return to Login
            </Link>
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="name@company.com"
              disabled={isLoading}
              className={`flex h-10 w-full rounded-xl border bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/20 focus-visible:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 dark:bg-slate-950/40 dark:placeholder:text-slate-500 ${errors.email ? "border-red-500 focus-visible:ring-red-500/20 dark:border-red-500/50" : "border-slate-200 dark:border-slate-800"
                }`}
              {...register("email")}
            />
            {errors.email && (
              <p className="text-xs text-red-500 font-medium">{errors.email.message}</p>
            )}
          </div>

          <LoadingButton type="submit" isLoading={isLoading} loadingText="Sending security link...">
            Send Reset Link
          </LoadingButton>

          <div className="text-center pt-2">
            <Link
              href="/login"
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
            >
              Back to Login
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}

export default ForgotPasswordForm;
