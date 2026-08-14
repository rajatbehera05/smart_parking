"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Camera, 
  Mail, 
  Phone, 
  UserCheck, 
  Calendar, 
  Clock, 
  Shield, 
  Download, 
  LogOut, 
  Edit3, 
  Save, 
  RefreshCw, 
  CheckCircle2, 
  Loader2 
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  role: "Admin" | "Operator";
  employeeId: string;
  joinedDate: string;
  lastLogin: string;
  status: "Online" | "Offline";
  avatarUrl?: string;
}

interface ProfileInfoCardProps {
  user: UserProfile;
  isEditing: boolean;
  onToggleEdit: () => void;
  onSave: () => void;
  onResetPassword: () => void;
  onLogout: () => void;
  saving?: boolean;
}

export function ProfileInfoCard({
  user,
  isEditing,
  onToggleEdit,
  onSave,
  onResetPassword,
  onLogout,
  saving = false
}: ProfileInfoCardProps) {
  const [uploading, setUploading] = useState(false);
  const [avatar, setAvatar] = useState(user.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256&h=256");
  const [reportState, setReportState] = useState<"idle" | "generating" | "success">("idle");

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploading(true);
      // Simulate file upload
      setTimeout(() => {
        const file = e.target.files![0];
        const localUrl = URL.createObjectURL(file);
        setAvatar(localUrl);
        setUploading(false);
      }, 1200);
    }
  };

  const handleDownloadReport = () => {
    setReportState("generating");
    setTimeout(() => {
      setReportState("success");
      setTimeout(() => setReportState("idle"), 2500);
      
      // Simulate file download by creating a mock text content
      const docContent = `ParkFlow Profile Report\n====================\nName: ${user.name}\nEmail: ${user.email}\nRole: ${user.role}\nEmployee ID: ${user.employeeId}\nStatus: ${user.status}\nJoined: ${user.joinedDate}\nLast Login: ${user.lastLogin}\nGenerated At: ${new Date().toLocaleString()}`;
      const blob = new Blob([docContent], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${user.name.toLowerCase().replace(/\s+/g, "_")}_profile_report.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 1500);
  };

  return (
    <Card className="border border-slate-800 bg-slate-900/60 backdrop-blur-md overflow-hidden flex flex-col h-full rounded-2xl">
      {/* Top Banner Accent */}
      <div className="h-28 bg-gradient-to-r from-cyan-600/30 via-violet-600/25 to-pink-600/30 relative" />

      {/* Profile Details Container */}
      <div className="px-6 pb-6 flex-1 flex flex-col items-center -mt-14">
        {/* Avatar Area */}
        <div className="relative group">
          <div className="size-28 rounded-full border-4 border-slate-900 overflow-hidden bg-slate-800 shadow-xl relative">
            {uploading ? (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-950/70">
                <Loader2 className="h-6 w-6 text-cyan-400 animate-spin" />
              </div>
            ) : (
              <img 
                src={avatar} 
                alt={user.name} 
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            )}
          </div>
          
          <label className="absolute bottom-0 right-0 p-2 bg-slate-800 border border-slate-700 hover:bg-slate-700 hover:border-slate-600 text-slate-200 rounded-full cursor-pointer shadow-md transition-colors group-hover:scale-110">
            <Camera className="h-4 w-4" />
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={handleAvatarChange} 
              disabled={uploading} 
            />
          </label>
        </div>

        {/* Name & Role */}
        <div className="mt-4 text-center">
          <h2 className="text-xl font-bold text-white tracking-tight">{user.name}</h2>
          <div className="flex items-center justify-center gap-2 mt-1.5">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide border ${
              user.role === "Admin" 
                ? "bg-violet-500/10 text-violet-400 border-violet-500/20" 
                : "bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
            }`}>
              {user.role}
            </span>
            <span className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
              user.status === "Online" 
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                : "bg-slate-500/10 text-slate-400 border-slate-500/20"
            }`}>
              <span className={`h-1.5 w-1.5 rounded-full ${
                user.status === "Online" ? "bg-emerald-400 animate-pulse" : "bg-slate-400"
              }`} />
              {user.status}
            </span>
          </div>
        </div>

        {/* User Info List */}
        <div className="w-full mt-6 space-y-3.5 border-t border-b border-slate-800/80 py-5 text-sm">
          <div className="flex justify-between items-center text-slate-400">
            <span className="flex items-center gap-2"><Shield className="h-4 w-4 text-slate-500" /> Employee ID</span>
            <span className="font-mono text-slate-200">{user.employeeId}</span>
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span className="flex items-center gap-2"><Mail className="h-4 w-4 text-slate-500" /> Email</span>
            <span className="text-slate-200 truncate max-w-[180px]">{user.email}</span>
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span className="flex items-center gap-2"><Phone className="h-4 w-4 text-slate-500" /> Phone</span>
            <span className="text-slate-200">{user.phone}</span>
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span className="flex items-center gap-2"><Calendar className="h-4 w-4 text-slate-500" /> Joined</span>
            <span className="text-slate-200">{user.joinedDate}</span>
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-slate-500" /> Last Login</span>
            <span className="text-slate-200 text-xs">{user.lastLogin}</span>
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="w-full mt-6 space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Quick Actions</h3>
          
          <div className="grid grid-cols-2 gap-2">
            {isEditing ? (
              <Button 
                onClick={onSave}
                disabled={saving}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl border-emerald-500 transition-colors flex items-center justify-center gap-1.5 h-10"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                Save
              </Button>
            ) : (
              <Button 
                onClick={onToggleEdit}
                variant="outline" 
                className="w-full border-slate-700 hover:bg-slate-800 text-slate-200 rounded-xl transition-colors flex items-center justify-center gap-1.5 h-10"
              >
                <Edit3 className="h-4 w-4" />
                Edit Info
              </Button>
            )}
            
            <Button 
              onClick={handleDownloadReport}
              disabled={reportState === "generating"}
              variant="outline"
              className="w-full border-slate-700 hover:bg-slate-800 text-slate-200 rounded-xl transition-colors flex items-center justify-center gap-1.5 h-10"
            >
              {reportState === "generating" ? (
                <Loader2 className="h-4 w-4 animate-spin text-cyan-400" />
              ) : reportState === "success" ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              Report
            </Button>
          </div>

          <Button 
            onClick={onResetPassword}
            variant="outline"
            className="w-full border-slate-700 hover:bg-slate-800 text-slate-200 rounded-xl transition-colors flex items-center justify-center gap-1.5 h-10"
          >
            <RefreshCw className="h-4 w-4" />
            Reset Password
          </Button>

          <Button 
            onClick={onLogout}
            variant="destructive"
            className="w-full rounded-xl transition-colors flex items-center justify-center gap-1.5 h-10 mt-1"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>
    </Card>
  );
}
