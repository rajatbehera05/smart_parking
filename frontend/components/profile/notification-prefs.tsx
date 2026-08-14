"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  BellRing, 
  Mail, 
  MessageSquare, 
  Smartphone, 
  Car, 
  Wrench 
} from "lucide-react";

export interface NotificationPrefsData {
  email: boolean;
  sms: boolean;
  push: boolean;
  parkingAlerts: boolean;
  maintenanceAlerts: boolean;
}

interface NotificationPrefsProps {
  data: NotificationPrefsData;
  onChange: (field: keyof NotificationPrefsData, value: boolean) => void;
}

export function NotificationPrefs({ data, onChange }: NotificationPrefsProps) {
  const prefItems = [
    {
      id: "email" as keyof NotificationPrefsData,
      title: "Email Notifications",
      description: "Receive hourly status briefings, shift summaries, and invoice copies via email.",
      icon: Mail,
      color: "text-blue-400",
    },
    {
      id: "sms" as keyof NotificationPrefsData,
      title: "SMS Notifications",
      description: "Get urgent text notifications regarding system outages or active alarms.",
      icon: MessageSquare,
      color: "text-teal-400",
    },
    {
      id: "push" as keyof NotificationPrefsData,
      title: "Push Notifications",
      description: "Display local system warnings, slot triggers, and user checks on your monitor.",
      icon: Smartphone,
      color: "text-violet-400",
    },
    {
      id: "parkingAlerts" as keyof NotificationPrefsData,
      title: "Parking Alerts",
      description: "Be notified immediately if a slot remains occupied past the reserved limits.",
      icon: Car,
      color: "text-pink-400",
    },
    {
      id: "maintenanceAlerts" as keyof NotificationPrefsData,
      title: "Maintenance Alerts",
      description: "Receive prompt notifications when a sensor reports low battery or malfunction status.",
      icon: Wrench,
      color: "text-amber-400",
    },
  ];

  return (
    <Card className="border border-slate-800 bg-slate-900/60 backdrop-blur-md rounded-2xl">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
          <BellRing className="h-5 w-5 text-cyan-400" />
          Notification Preferences
        </CardTitle>
        <CardDescription className="text-slate-400">
          Customize how you would like to be alerted about parking operations and system activities.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="divide-y divide-slate-800/60">
          {prefItems.map((item, idx) => {
            const Icon = item.icon;
            const checked = data[item.id];
            
            return (
              <div 
                key={item.id} 
                className={`flex items-center justify-between py-4 ${
                  idx === 0 ? "pt-0" : ""
                } ${
                  idx === prefItems.length - 1 ? "pb-0" : ""
                }`}
              >
                <div className="flex items-start gap-3.5 pr-4">
                  <div className={`p-2 rounded-xl bg-slate-950/20 border border-slate-800/80 ${item.color} mt-0.5`}>
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{item.description}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onChange(item.id, !checked)}
                  className={`w-11 h-6 rounded-full p-1 transition-colors duration-300 focus:outline-none shrink-0 ${
                    checked ? "bg-cyan-500" : "bg-slate-700"
                  }`}
                >
                  <motion.div 
                    layout 
                    className="bg-white w-4 h-4 rounded-full shadow-sm"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
