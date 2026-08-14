import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { NavigationItem } from "@/constants/navigation";

interface SidebarItemProps extends NavigationItem {
  active: boolean;
  collapsed?: boolean;
}

export function SidebarItem({ href, label, icon: Icon, active, collapsed }: SidebarItemProps) {
  return (
    <motion.li whileHover={{ x: 2, scale: 1.01 }} transition={{ type: "spring", stiffness: 220, damping: 18 }}>
      <Link
        href={href}
        className={cn(
          "flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition-all",
          active
            ? "bg-primary/10 text-primary shadow-[inset_0_0_0_1px_var(--border)]"
            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800/80 dark:hover:text-white"
        )}
      >
        <Icon className="h-4 w-4 shrink-0" />
        {!collapsed && <span>{label}</span>}
      </Link>
    </motion.li>
  );
}
