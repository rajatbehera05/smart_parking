"use client";

import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, CarFront } from "lucide-react";
import { useState } from "react";
import { navigationItems } from "@/constants/navigation";
import { SidebarItem } from "@/components/layout/sidebar-item";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  collapsed?: boolean;
  onCollapse?: (collapsed: boolean) => void;
}

export function Sidebar({ collapsed: controlledCollapsed, onCollapse }: SidebarProps) {
  const pathname = usePathname();
  const [internalCollapsed, setInternalCollapsed] = useState(false);

  const collapsed = controlledCollapsed ?? internalCollapsed;

  const toggleCollapsed = () => {
    const next = !collapsed;
    setInternalCollapsed(next);
    onCollapse?.(next);
  };

  return (
    <aside
      className={`hidden flex-col border-r border-slate-200 bg-white lg:flex dark:border-slate-800/80 dark:bg-slate-950/80 transition-colors duration-300 ${collapsed ? "w-20" : "w-72"}`}
    >
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800/80 p-4">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="rounded-2xl bg-primary/10 p-2 text-primary">
            <CarFront className="h-5 w-5" />
          </div>
          <AnimatePresence initial={false} mode="wait">
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-white font-heading">ParkFlow</p>
                <p className="text-xs text-slate-500">Smart Parking OS</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleCollapsed}
          className="rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-slate-800"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <nav className="flex-1 overflow-y-auto p-3">
        <ul className="space-y-1.5">
          {navigationItems.map((item) => (
            <SidebarItem
              key={item.href}
              {...item}
              active={pathname === item.href}
              collapsed={collapsed}
            />
          ))}
        </ul>
      </nav>
    </aside>
  );
}
