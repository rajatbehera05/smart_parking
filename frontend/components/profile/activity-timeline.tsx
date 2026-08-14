"use client";

import { motion } from "framer-motion";
import { 
  UserCheck, 
  LogIn, 
  PlusCircle, 
  Cpu, 
  Car, 
  Clock 
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface ActivityItem {
  id: string;
  type: "profile" | "login" | "slot" | "sensor" | "occupy";
  title: string;
  description: string;
  time: string;
  icon: React.ComponentType<any>;
  color: string;
  bg: string;
}

const activities: ActivityItem[] = [
  {
    id: "1",
    type: "profile",
    title: "Updated Profile",
    description: "Changed office telephone number and updated notification preferences.",
    time: "10 minutes ago",
    icon: UserCheck,
    color: "text-cyan-400 border-cyan-500/30",
    bg: "bg-cyan-500/10",
  },
  {
    id: "2",
    type: "login",
    title: "Logged In",
    description: "Successfully authorized from Chrome browser on Windows 11.",
    time: "2 hours ago",
    icon: LogIn,
    color: "text-emerald-400 border-emerald-500/30",
    bg: "bg-emerald-500/10",
  },
  {
    id: "3",
    type: "slot",
    title: "Added Parking Slot",
    description: "Registered slot 'A-24' inside Level 1 General Admin parking segment.",
    time: "1 day ago",
    icon: PlusCircle,
    color: "text-violet-400 border-violet-500/30",
    bg: "bg-violet-500/10",
  },
  {
    id: "4",
    type: "sensor",
    title: "Sensor Connected",
    description: "Calibrated and synced IoT ultrasonic sensor node #8843.",
    time: "2 days ago",
    icon: Cpu,
    color: "text-amber-400 border-amber-500/30",
    bg: "bg-amber-500/10",
  },
  {
    id: "5",
    type: "occupy",
    title: "Parking Slot Occupied",
    description: "Slot 'B-12' status changed to Occupied (License plate: TX-8893).",
    time: "3 days ago",
    icon: Car,
    color: "text-pink-400 border-pink-500/30",
    bg: "bg-pink-500/10",
  },
];

export function ActivityTimeline() {
  return (
    <Card className="border border-slate-800 bg-slate-900/60 backdrop-blur-md rounded-2xl h-full flex flex-col">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
          <Clock className="h-5 w-5 text-cyan-400" />
          Recent Activity Timeline
        </CardTitle>
        <CardDescription className="text-slate-400">
          Track your recent shifts, actions, configuration logs, and parking modifications.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="flex-1 pb-6">
        <div className="relative border-l border-slate-800 ml-3 pl-6 space-y-6 py-2">
          {activities.map((act, index) => {
            const Icon = act.icon;
            
            return (
              <motion.div
                key={act.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08, duration: 0.3 }}
                className="relative"
              >
                {/* Connector Dot */}
                <div className={`absolute -left-[37px] top-1.5 p-1 rounded-full border bg-slate-900 ${act.color} flex items-center justify-center`}>
                  <Icon className="h-3.5 w-3.5" />
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-white">{act.title}</h4>
                    <span className="text-[11px] text-slate-500 font-medium whitespace-nowrap">{act.time}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    {act.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
