"use client";

import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthCard } from "@/components/auth/AuthCard";
import { RegisterForm } from "@/components/forms/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthLayout>
      <AuthCard className="max-w-2xl md:p-8">
        <RegisterForm />
      </AuthCard>
    </AuthLayout>
  );
}
