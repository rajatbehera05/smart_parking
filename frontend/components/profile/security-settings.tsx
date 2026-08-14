"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  KeyRound,
  Smartphone,
  History,
  Monitor,
  SmartphoneIcon,
  X,
  AlertTriangle,
  CheckCircle,
  Loader2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PasswordInput } from "@/components/common/PasswordInput";

interface Session {
  id: string;
  device: string;
  browser: string;
  ip: string;
  location: string;
  lastActive: string;
  isCurrent: boolean;
  type: "desktop" | "mobile";
}

interface LoginLog {
  id: string;
  time: string;
  device: string;
  location: string;
  status: "Success" | "Failed";
  ip: string;
}

export function SecuritySettings() {
  const [twoFactor, setTwoFactor] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  // Simulated change password states
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [changingPassword, setChangingPassword] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  const [sessions, setSessions] = useState<Session[]>([
    {
      id: "1",
      device: "Windows 11 PC",
      browser: "Chrome 122.0",
      ip: "192.168.1.145",
      location: "New York, USA",
      lastActive: "Active now",
      isCurrent: true,
      type: "desktop",
    },
    {
      id: "2",
      device: "iPhone 15 Pro",
      browser: "Safari Mobile",
      ip: "172.56.21.89",
      location: "New York, USA",
      lastActive: "2 hours ago",
      isCurrent: false,
      type: "mobile",
    },
    {
      id: "3",
      device: "macOS Macbook Air",
      browser: "Firefox Dev Edition",
      ip: "192.168.1.200",
      location: "Boston, USA",
      lastActive: "3 days ago",
      isCurrent: false,
      type: "desktop",
    },
  ]);

  const loginHistory: LoginLog[] = [
    { id: "1", time: "2026-07-29 09:12 AM", device: "Chrome 122.0 (Windows)", location: "New York, USA", status: "Success", ip: "192.168.1.145" },
    { id: "2", time: "2026-07-28 08:34 PM", device: "Safari Mobile (iPhone)", location: "New York, USA", status: "Success", ip: "172.56.21.89" },
    { id: "3", time: "2026-07-28 02:15 PM", device: "Chrome 122.0 (Windows)", location: "New York, USA", status: "Success", ip: "192.168.1.145" },
    { id: "4", time: "2026-07-27 11:02 AM", device: "Firefox (macOS)", location: "Boston, USA", status: "Success", ip: "192.168.1.200" },
    { id: "5", time: "2026-07-26 06:45 PM", device: "Unknown Device", location: "Miami, USA", status: "Failed", ip: "204.12.5.42" },
  ];

  const handleRevokeSession = (id: string) => {
    setSessions(sessions.filter(s => s.id !== id));
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess(false);

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("All fields are required.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError("Password must be at least 8 characters.");
      return;
    }

    setChangingPassword(true);
    setTimeout(() => {
      setChangingPassword(false);
      setPasswordSuccess(true);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setTimeout(() => {
        setShowPasswordModal(false);
        setPasswordSuccess(false);
      }, 1500);
    }, 1500);
  };

  return (
    <Card className="border border-slate-800 bg-slate-900/60 backdrop-blur-md rounded-2xl">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-cyan-400" />
          Security Settings
        </CardTitle>
        <CardDescription className="text-slate-400">
          Manage credentials, security layers, and check active system logins.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Row actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Button
            onClick={() => setShowPasswordModal(true)}
            variant="outline"
            className="flex items-center justify-center gap-2 border-slate-800 bg-slate-950/20 hover:bg-slate-800 text-slate-200 h-12 rounded-xl transition-all"
          >
            <KeyRound className="h-4.5 w-4.5 text-cyan-400" />
            Change Password
          </Button>

          <Button
            onClick={() => setShowHistoryModal(true)}
            variant="outline"
            className="flex items-center justify-center gap-2 border-slate-800 bg-slate-950/20 hover:bg-slate-800 text-slate-200 h-12 rounded-xl transition-all"
          >
            <History className="h-4.5 w-4.5 text-cyan-400" />
            View Login History
          </Button>
        </div>

        {/* 2FA Toggle Row */}
        <div className="flex items-center justify-between p-4 rounded-xl border border-slate-800/80 bg-slate-950/30">
          <div className="flex items-start gap-3">
            <Smartphone className="h-5 w-5 text-violet-400 mt-0.5" />
            <div>
              <h4 className="text-sm font-semibold text-white">Two-Factor Authentication</h4>
              <p className="text-xs text-slate-400 mt-0.5">Secure your employee account using standard SMS or authenticator codes.</p>
            </div>
          </div>
          <button
            onClick={() => setTwoFactor(!twoFactor)}
            className={`w-11 h-6 rounded-full p-1 transition-colors duration-300 focus:outline-none ${twoFactor ? "bg-cyan-500" : "bg-slate-700"
              }`}
          >
            <motion.div
              layout
              className="bg-white w-4 h-4 rounded-full shadow-sm"
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
        </div>

        {/* Active Sessions list */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Active Device Sessions</h4>
          <div className="space-y-2">
            <AnimatePresence initial={false}>
              {sessions.map((session) => (
                <motion.div
                  key={session.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="flex items-center justify-between p-3.5 rounded-xl border border-slate-800/60 bg-slate-950/10 hover:border-slate-800 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-800 text-slate-400">
                      {session.type === "desktop" ? <Monitor className="h-4 w-4" /> : <SmartphoneIcon className="h-4 w-4" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">{session.device}</span>
                        {session.isCurrent && (
                          <span className="px-1.5 py-0.2 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded text-[10px] font-medium">
                            Current Session
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">{session.browser} • {session.ip} • {session.location}</p>
                    </div>
                  </div>
                  {!session.isCurrent && (
                    <Button
                      onClick={() => handleRevokeSession(session.id)}
                      variant="ghost"
                      size="sm"
                      className="text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 h-8 rounded-lg px-2.5 border border-transparent hover:border-rose-500/20"
                    >
                      Revoke
                    </Button>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </CardContent>

      {/* Change Password Modal */}
      <AnimatePresence>
        {showPasswordModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
              onClick={() => setShowPasswordModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl text-slate-100"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <KeyRound className="h-5 w-5 text-cyan-400" />
                  Change Password
                </h3>
                <button onClick={() => setShowPasswordModal(false)} className="text-slate-400 hover:text-white p-1">
                  <X className="h-5 w-5" />
                </button>
              </div>

              {passwordSuccess ? (
                <div className="py-6 text-center space-y-3">
                  <CheckCircle className="h-12 w-12 text-emerald-400 mx-auto animate-bounce" />
                  <h4 className="text-md font-semibold text-white">Password Updated Successfully</h4>
                  <p className="text-sm text-slate-400">Your credentials have been securely refreshed.</p>
                </div>
              ) : (
                <form onSubmit={handlePasswordSubmit} className="space-y-4">
                  {passwordError && (
                    <div className="flex items-center gap-2 p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-xs text-rose-400">
                      <AlertTriangle className="h-4 w-4 shrink-0" />
                      <span>{passwordError}</span>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Current Password</label>
                    <PasswordInput
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">New Password</label>
                    <PasswordInput
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Confirm New Password</label>
                    <PasswordInput
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                  </div>

                  <div className="flex justify-end gap-2.5 pt-2">
                    <Button
                      type="button"
                      onClick={() => setShowPasswordModal(false)}
                      variant="ghost"
                      className="rounded-xl border border-slate-800 hover:bg-slate-800"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={changingPassword}
                      className="bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl border border-cyan-500 flex items-center justify-center gap-1.5"
                    >
                      {changingPassword && <Loader2 className="h-4 w-4 animate-spin" />}
                      Update Password
                    </Button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Login History Modal */}
      <AnimatePresence>
        {showHistoryModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
              onClick={() => setShowHistoryModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl text-slate-100"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <History className="h-5 w-5 text-cyan-400" />
                  Account Login History
                </h3>
                <button onClick={() => setShowHistoryModal(false)} className="text-slate-400 hover:text-white p-1">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/30">
                <table className="w-full text-left text-sm text-slate-400 border-collapse">
                  <thead className="bg-slate-900 text-xs font-semibold uppercase tracking-wider text-slate-300 border-b border-slate-850">
                    <tr>
                      <th className="p-3">Time</th>
                      <th className="p-3">Device & Browser</th>
                      <th className="p-3">Location & IP</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50">
                    {loginHistory.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-900/30 transition-colors">
                        <td className="p-3 text-slate-300 whitespace-nowrap">{log.time}</td>
                        <td className="p-3 text-white font-medium whitespace-nowrap">{log.device}</td>
                        <td className="p-3 whitespace-nowrap">
                          <div>{log.location}</div>
                          <div className="text-[11px] font-mono text-slate-500 mt-0.5">{log.ip}</div>
                        </td>
                        <td className="p-3 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${log.status === "Success"
                              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                              : "bg-rose-500/10 text-rose-400 border-rose-500/20"
                            }`}>
                            {log.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Card>
  );
}
