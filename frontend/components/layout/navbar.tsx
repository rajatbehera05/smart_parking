"use client";

import { motion } from "framer-motion";
import { Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { NotificationButton } from "@/components/layout/notification-button";
import { SearchBar } from "@/components/layout/search-bar";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { UserMenu } from "@/components/layout/user-menu";

interface NavbarProps {
  onToggleSidebar?: () => void;
  sidebarCollapsed?: boolean;
}

export function Navbar({ onToggleSidebar, sidebarCollapsed }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-b border-border bg-white px-4 py-4 sm:px-6 dark:border-slate-800/80 dark:bg-slate-950/70 transition-colors duration-300">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={onToggleSidebar}
            className="hidden rounded-full border-border bg-white text-foreground shadow-sm hover:bg-slate-50 hover:text-slate-900 lg:inline-flex dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {sidebarCollapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setMobileOpen((value) => !value)}
            className="rounded-full border-border bg-white text-foreground shadow-sm hover:bg-slate-50 hover:text-slate-900 lg:hidden dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Menu className="h-4 w-4" />
          </Button>
          <div>
            <p className="text-sm text-slate-400">Operations overview</p>
            <div className="flex items-center gap-2">
              <p className="text-base font-semibold text-slate-800 dark:text-white">Smart IoT Parking System</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <SearchBar />
          <NotificationButton />
          <ThemeToggle />
          <UserMenu />
        </div>
      </div>

      {mobileOpen ? (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm lg:hidden dark:border-slate-800 dark:bg-slate-900/90"
        >
          <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-500">Quick actions</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" className="border-slate-200 bg-transparent text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">
              New Reservation
            </Button>
            <Button variant="outline" className="border-slate-200 bg-transparent text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">
              Update Sensors
            </Button>
          </div>
        </motion.div>
      ) : null}
    </header>
  );
}
