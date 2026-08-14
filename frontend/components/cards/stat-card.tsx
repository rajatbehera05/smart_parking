import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Minus, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type StatCardProps = {
  title: string;
  value: string;
  description: string;
  change: string;
  trend: "up" | "down" | "stable";
  icon: LucideIcon;
  accent?: string;
};

export function StatCard({ title, value, description, change, trend, icon: Icon, accent = "text-cyan-400" }: StatCardProps) {
  const trendConfig = {
    up: {
      icon: ArrowUpRight,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    down: {
      icon: ArrowDownRight,
      color: "text-rose-400",
      bg: "bg-rose-500/10",
    },
    stable: {
      icon: Minus,
      color: "text-slate-400",
      bg: "bg-slate-500/10",
    },
  }[trend];

  const TrendIcon = trendConfig.icon;

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 220, damping: 20 }}
      className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_0_0_1px_rgba(15,23,42,0.03)] dark:border-slate-800/80 dark:bg-slate-900/70 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.02)] dark:backdrop-blur-xl"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-foreground">{value}</p>
        </div>
        <div className={cn("rounded-2xl p-2.5 bg-primary/10 text-primary", accent)}> 
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <p className="mt-3 text-sm text-muted-foreground">{description}</p>

      <div className="mt-5 flex items-center justify-between">
        <div className={cn("flex items-center gap-1 rounded-full px-2.5 py-1 text-sm font-medium", trendConfig.bg, trendConfig.color)}>
          <TrendIcon className="h-4 w-4" />
          <span>{change}</span>
        </div>
        <div className="flex items-end gap-1">
          {[24, 38, 30, 44, 54].map((bar, index) => (
            <div key={`${title}-${index}`} className="w-1.5 rounded-full bg-gradient-to-t from-cyan-500/70 to-cyan-300/30" style={{ height: `${bar}px` }} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
