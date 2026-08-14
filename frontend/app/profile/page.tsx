"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppShell } from "@/components/layout/app-shell";
import { ProfileStats } from "@/components/profile/profile-stats";
import { ProfileInfoCard } from "@/components/profile/profile-info-card";
import { PersonalInfoForm, PersonalInfoData } from "@/components/profile/personal-info-form";
import { SecuritySettings } from "@/components/profile/security-settings";
import { NotificationPrefs, NotificationPrefsData } from "@/components/profile/notification-prefs";
import { ActivityTimeline } from "@/components/profile/activity-timeline";
import { CheckCircle, AlertCircle, X, Sparkles } from "lucide-react";

export default function ProfilePage() {
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  // Custom toast alert state
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" | "error" } | null>(null);

  // Profile data
  const [userProfile, setUserProfile] = useState({
    name: "Alex Carter",
    email: "alex.carter@parkflow.io",
    phone: "+1 (555) 234-5678",
    role: "Admin" as const,
    employeeId: "PF-9842",
    joinedDate: "Jan 15, 2024",
    lastLogin: "Jul 29, 2026 09:12 AM",
    status: "Online" as const,
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256&h=256"
  });

  // Personal Info Form State
  const [personalInfo, setPersonalInfo] = useState<PersonalInfoData>({
    name: "Alex Carter",
    email: "alex.carter@parkflow.io",
    phone: "+1 (555) 234-5678",
    address: "742 Evergreen Terrace",
    city: "Springfield",
    state: "Oregon",
    country: "United States",
    zipCode: "97477"
  });

  // Notification Preferences State
  const [notifications, setNotifications] = useState<NotificationPrefsData>({
    email: true,
    sms: false,
    push: true,
    parkingAlerts: true,
    maintenanceAlerts: true
  });

  // Simulate initial load
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const triggerToast = (message: string, type: "success" | "info" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handlePersonalInfoChange = (field: keyof PersonalInfoData, value: string) => {
    setPersonalInfo(prev => ({ ...prev, [field]: value }));
  };

  const handleNotificationChange = (field: keyof NotificationPrefsData, value: boolean) => {
    setNotifications(prev => ({ ...prev, [field]: value }));
    triggerToast(`Notification settings updated.`, "info");
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setUserProfile(prev => ({
        ...prev,
        name: personalInfo.name,
        email: personalInfo.email,
        phone: personalInfo.phone
      }));
      setSaving(false);
      setIsEditing(false);
      triggerToast("Profile information saved successfully.");
    }, 900);
  };

  const handleResetPassword = () => {
    triggerToast("Password reset link sent to registered email.", "info");
  };

  const handleLogout = () => {
    triggerToast("Initiating secure logout protocol...", "error");
  };

  if (loading) {
    return (
      <AppShell>
        <div className="space-y-6 animate-pulse">
          {/* Header Skeleton */}
          <div className="flex flex-col gap-2">
            <div className="h-8 w-48 bg-slate-800 rounded-xl" />
            <div className="h-4 w-72 bg-slate-800 rounded-xl" />
          </div>

          {/* Stats Grid Skeleton */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-32 bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 space-y-4">
                <div className="flex justify-between items-center">
                  <div className="h-3.5 w-24 bg-slate-800 rounded" />
                  <div className="h-8 w-8 bg-slate-800 rounded-lg" />
                </div>
                <div className="h-6 w-16 bg-slate-800 rounded" />
              </div>
            ))}
          </div>

          {/* Main Grid Skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 h-[550px] bg-slate-900/60 border border-slate-800/80 rounded-2xl" />
            <div className="lg:col-span-8 space-y-6">
              <div className="h-96 bg-slate-900/60 border border-slate-800/80 rounded-2xl" />
              <div className="h-80 bg-slate-900/60 border border-slate-800/80 rounded-2xl" />
            </div>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6 pb-12">
        {/* Page Title & Breadcrumb */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
              <Sparkles className="h-7 w-7 text-cyan-400" />
              Employee Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Manage personal configurations, monitor performance, and review activity timelines.
            </p>
          </div>
        </div>

        {/* Dashboard Account Statistics */}
        <ProfileStats />

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Info & Actions */}
          <div className="lg:col-span-4">
            <ProfileInfoCard
              user={userProfile}
              isEditing={isEditing}
              onToggleEdit={() => setIsEditing(true)}
              onSave={handleSave}
              onResetPassword={handleResetPassword}
              onLogout={handleLogout}
              saving={saving}
            />
          </div>

          {/* Right Column: Settings Sections */}
          <div className="lg:col-span-8 space-y-6">
            {/* Personal Details Form */}
            <PersonalInfoForm
              data={personalInfo}
              isEditing={isEditing}
              onChange={handlePersonalInfoChange}
            />

            {/* Notification Configurations & Security Settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <NotificationPrefs
                data={notifications}
                onChange={handleNotificationChange}
              />
              <SecuritySettings />
            </div>

            {/* Activity Log */}
            <ActivityTimeline />
          </div>
        </div>
      </div>

      {/* Custom Toast Banner */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3.5 rounded-xl border shadow-2xl backdrop-blur-md max-w-sm"
            style={{
              backgroundColor:
                toast.type === "success" ? "rgba(16, 185, 129, 0.15)" :
                  toast.type === "error" ? "rgba(239, 68, 68, 0.15)" : "rgba(6, 182, 212, 0.15)",
              borderColor:
                toast.type === "success" ? "rgba(16, 185, 129, 0.3)" :
                  toast.type === "error" ? "rgba(239, 68, 68, 0.3)" : "rgba(6, 182, 212, 0.3)",
              color:
                toast.type === "success" ? "#34d399" :
                  toast.type === "error" ? "#f87171" : "#22d3ee",
            }}
          >
            {toast.type === "success" && <CheckCircle className="h-5 w-5 shrink-0" />}
            {toast.type === "error" && <AlertCircle className="h-5 w-5 shrink-0" />}
            {toast.type === "info" && <Sparkles className="h-5 w-5 shrink-0" />}

            <p className="text-sm font-medium text-slate-100 pr-4">{toast.message}</p>

            <button
              onClick={() => setToast(null)}
              className="text-slate-400 hover:text-white transition-colors p-0.5 ml-auto"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </AppShell>
  );
}
