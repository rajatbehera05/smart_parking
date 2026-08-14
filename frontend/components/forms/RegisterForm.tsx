"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { LoadingButton } from "@/components/common/LoadingButton";
import { PasswordInput } from "@/components/common/PasswordInput";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const registerSchema = z
  .object({
    fullName: z.string().min(2, "Full Name must be at least 2 characters"),
    email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
    phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number (e.g., +1234567890)"),
    employeeId: z.string().regex(/^PK-\d{4,6}$/, "ID must match PK-XXXX (e.g., PK-1024)"),
    role: z.enum(["admin", "manager", "operator", "security"], {
      message: "Please select an operating role",
    }),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain at least one uppercase letter")
      .regex(/[a-z]/, "Must contain at least one lowercase letter")
      .regex(/[0-9]/, "Must contain at least one number")
      .regex(/[^A-Za-z0-9]/, "Must contain at least one special character"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    acceptTerms: z.literal(true, {
      message: "You must accept the terms & conditions",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const router = useRouter();
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [successMsg, setSuccessMsg] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      employeeId: "PK-",
      password: "",
      confirmPassword: "",
    },
  });

  const selectedRole = watch("role");

  const onSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    // Simulate API registration lag
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock register validation
    if (data.email === "taken@parkflow.com") {
      setIsLoading(false);
      setErrorMsg("This email address is already registered.");
    } else {
      setSuccessMsg("Account created successfully! Redirecting for email verification...");
      setTimeout(() => {
        router.push(`/verify-email?email=${encodeURIComponent(data.email)}`);
      }, 1500);
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col space-y-2 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Create account
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Fill in the details to register as a Smart Parking operator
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

        {successMsg && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{successMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label
              htmlFor="fullName"
              className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              Full Name
            </label>
            <input
              id="fullName"
              placeholder="John Doe"
              disabled={isLoading}
              className={`flex h-10 w-full rounded-xl border bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/20 focus-visible:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 dark:bg-slate-950/40 dark:placeholder:text-slate-500 ${errors.fullName ? "border-red-500 focus-visible:ring-red-500/20 dark:border-red-500/50" : "border-slate-200 dark:border-slate-800"
                }`}
              {...register("fullName")}
            />
            {errors.fullName && (
              <p className="text-xs text-red-500 font-medium">{errors.fullName.message}</p>
            )}
          </div>

          {/* Email */}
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
              placeholder="john@company.com"
              disabled={isLoading}
              className={`flex h-10 w-full rounded-xl border bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/20 focus-visible:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 dark:bg-slate-950/40 dark:placeholder:text-slate-500 ${errors.email ? "border-red-500 focus-visible:ring-red-500/20 dark:border-red-500/50" : "border-slate-200 dark:border-slate-800"
                }`}
              {...register("email")}
            />
            {errors.email && (
              <p className="text-xs text-red-500 font-medium">{errors.email.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Phone Number */}
          <div className="space-y-1.5">
            <label
              htmlFor="phone"
              className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              Phone Number
            </label>
            <input
              id="phone"
              placeholder="+1234567890"
              disabled={isLoading}
              className={`flex h-10 w-full rounded-xl border bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/20 focus-visible:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 dark:bg-slate-950/40 dark:placeholder:text-slate-500 ${errors.phone ? "border-red-500 focus-visible:ring-red-500/20 dark:border-red-500/50" : "border-slate-200 dark:border-slate-800"
                }`}
              {...register("phone")}
            />
            {errors.phone && (
              <p className="text-xs text-red-500 font-medium">{errors.phone.message}</p>
            )}
          </div>

          {/* Employee ID */}
          <div className="space-y-1.5">
            <label
              htmlFor="employeeId"
              className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              Employee ID
            </label>
            <input
              id="employeeId"
              placeholder="PK-1234"
              disabled={isLoading}
              className={`flex h-10 w-full rounded-xl border bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/20 focus-visible:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 dark:bg-slate-950/40 dark:placeholder:text-slate-500 ${errors.employeeId ? "border-red-500 focus-visible:ring-red-500/20 dark:border-red-500/50" : "border-slate-200 dark:border-slate-800"
                }`}
              {...register("employeeId")}
            />
            {errors.employeeId && (
              <p className="text-xs text-red-500 font-medium">{errors.employeeId.message}</p>
            )}
          </div>
        </div>

        {/* Role Select Dropdown */}
        <div className="space-y-1.5">
          <label
            htmlFor="role"
            className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
          >
            System Role
          </label>
          <div className="relative">
            <select
              id="role"
              disabled={isLoading}
              className={`flex h-10 w-full rounded-xl border bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/20 focus-visible:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 dark:bg-slate-950/40 appearance-none cursor-pointer ${errors.role ? "border-red-500 focus-visible:ring-red-500/20 dark:border-red-500/50" : "border-slate-200 dark:border-slate-800"
                }`}
              onChange={(e) => setValue("role", e.target.value as "admin" | "manager" | "operator" | "security", { shouldValidate: true })}
              value={selectedRole || ""}
            >
              <option value="" disabled className="text-slate-400">Select authorized role...</option>
              <option value="admin" className="text-slate-900 dark:text-slate-200 dark:bg-slate-950">Administrator</option>
              <option value="manager" className="text-slate-900 dark:text-slate-200 dark:bg-slate-950">Parking Manager</option>
              <option value="operator" className="text-slate-900 dark:text-slate-200 dark:bg-slate-950">Operations Attendant</option>
              <option value="security" className="text-slate-900 dark:text-slate-200 dark:bg-slate-950">Security Officer</option>
            </select>
            {/* Custom arrow down */}
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center text-slate-400">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
          {errors.role && (
            <p className="text-xs text-red-500 font-medium">{errors.role.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Password */}
          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              Password
            </label>
            <PasswordInput
              id="password"
              placeholder="••••••••"
              disabled={isLoading}
              error={errors.password?.message}
              {...register("password")}
            />
            {errors.password && (
              <p className="text-xs text-red-500 font-medium max-w-[200px] break-words">{errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="space-y-1.5">
            <label
              htmlFor="confirmPassword"
              className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              Confirm Password
            </label>
            <PasswordInput
              id="confirmPassword"
              placeholder="••••••••"
              disabled={isLoading}
              error={errors.confirmPassword?.message}
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <p className="text-xs text-red-500 font-medium">{errors.confirmPassword.message}</p>
            )}
          </div>
        </div>

        {/* Accept Terms Checkbox */}
        <div className="space-y-1.5">
          <div className="flex items-start space-x-2 py-1">
            <input
              id="acceptTerms"
              type="checkbox"
              disabled={isLoading}
              className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-950/40"
              {...register("acceptTerms")}
            />
            <label
              htmlFor="acceptTerms"
              className="text-xs font-medium text-slate-600 dark:text-slate-400 select-none cursor-pointer leading-tight"
            >
              I accept the{" "}
              <Link href="#" className="text-indigo-600 hover:underline dark:text-indigo-400">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="#" className="text-indigo-600 hover:underline dark:text-indigo-400">
                Privacy Policy
              </Link>
            </label>
          </div>
          {errors.acceptTerms && (
            <p className="text-xs text-red-500 font-medium">{errors.acceptTerms.message}</p>
          )}
        </div>

        <LoadingButton type="submit" isLoading={isLoading} loadingText="Registering Operator...">
          Create Operator Account
        </LoadingButton>
      </form>

      <div className="text-center pt-2">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-bold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
          >
            Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterForm;
