"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/common/PageHeader";
import { StatisticsCards } from "@/components/notifications/StatisticsCards";
import { NotificationSearch } from "@/components/notifications/NotificationSearch";
import { NotificationFilters, FilterState } from "@/components/notifications/NotificationFilters";
import { NotificationCard, NotificationItem } from "@/components/notifications/NotificationCard";
import { ActivityTimeline, ActivityItem } from "@/components/notifications/ActivityTimeline";
import { NotificationDrawer } from "@/components/drawers/NotificationDrawer";
import { EmptyState } from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";
import { CheckCheck, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function NotificationsPage() {
  // Search query state
  const [searchQuery, setSearchQuery] = React.useState("");

  // Filters state
  const [filters, setFilters] = React.useState<FilterState>({
    status: "all",
    category: "all",
    priority: "all",
    date: "all",
    sourceModule: "all",
  });

  // Active filter state triggered by clicking on Statistics Cards
  const [activeStatsFilter, setActiveStatsFilter] = React.useState<string>("all");

  // Selected notification for Drawer
  const [selectedNotification, setSelectedNotification] = React.useState<NotificationItem | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);

  // Mock Notifications Dataset
  const [notifications, setNotifications] = React.useState<NotificationItem[]>([
    {
      id: "NT-9048",
      title: "Critical Sensor Network Offline",
      description: "MQTT telemetry connection lost for 12 ultrasonic sensors in Zone C. Gateway has failed to reply after 3 attempts.",
      category: "sensor",
      priority: "critical",
      timestamp: "Today, 16:15",
      read: false,
      sourceModule: "MQTT Sensor Hub",
      relatedParkingSlot: "Zone C (C-01 to C-12)",
    },
    {
      id: "NT-9049",
      title: "Unauthorized Parking Violation Detected",
      description: "Camera AI detected vehicle CA-8942 parked in Reserved Spot A-01 without active booking credentials. Access gate alert raised.",
      category: "security",
      priority: "high",
      timestamp: "Today, 15:40",
      read: false,
      sourceModule: "Camera AI Surveillance",
      relatedVehicle: "CA-8942",
      relatedParkingSlot: "A-01",
    },
    {
      id: "NT-9050",
      title: "Payment Invoice Capture Successful",
      description: "Subscription billing payment of $85.00 captured successfully from user Alex Rivera. Transaction ref: ch_398a1290f.",
      category: "payment",
      priority: "low",
      timestamp: "Today, 14:30",
      read: true,
      sourceModule: "Stripe Billing Engine",
      relatedUser: "Alex Rivera",
    },
    {
      id: "NT-9051",
      title: "New Operator Registered",
      description: "New Operator account PK-8402 created for John Attendant under Operations Control department.",
      category: "user",
      priority: "medium",
      timestamp: "Yesterday, 18:22",
      read: false,
      sourceModule: "Admin Control Panel",
      relatedUser: "John Attendant",
    },
    {
      id: "NT-9052",
      title: "Parking Slot Allocation Error",
      description: "Reservation system failed to assign slot B-04 for booking RES-9281. Slot occupancy state conflicted with terminal sensors.",
      category: "parking",
      priority: "high",
      timestamp: "Yesterday, 11:15",
      read: true,
      sourceModule: "Reservation Dispatch",
      relatedParkingSlot: "B-04",
    },
    {
      id: "NT-9053",
      title: "System Performance Rotations",
      description: "API Gateway container cluster successfully auto-scaled to 4 nodes following a 42% spikes in reservations traffic.",
      category: "system",
      priority: "medium",
      timestamp: "Yesterday, 08:04",
      read: true,
      sourceModule: "Kubernetes Orchestrator",
    },
    {
      id: "NT-9054",
      title: "RFID Gate Barrier Blockage",
      description: "Barrier gate RFID sensor failed to release lock for vehicle TX-4091. Mechanical gate blockage alert detected at Gate 3.",
      category: "vehicle",
      priority: "critical",
      timestamp: "July 23, 2026",
      read: false,
      sourceModule: "Barrier IoT Controller",
      relatedVehicle: "TX-4091",
    },
    {
      id: "NT-9055",
      title: "Reservation Expired Clean-Up",
      description: "Booking RES-9481 automatically closed. Slot A-03 marked available after vehicle failed to arrive within the 30m grace interval.",
      category: "reservation",
      priority: "low",
      timestamp: "July 23, 2026",
      read: true,
      sourceModule: "Reservation Dispatch",
      relatedParkingSlot: "A-03",
    },
    {
      id: "NT-9056",
      title: "Card Payment Failed",
      description: "Stripe transaction failed for customer booking RES-9021. Reason: Insufficient funds on card ending 4242.",
      category: "payment",
      priority: "high",
      timestamp: "July 22, 2026",
      read: false,
      sourceModule: "Stripe Billing Engine",
      relatedUser: "Marcus Brody",
    },
  ]);

  // Mock Chronological Activities Dataset
  const [activities] = React.useState<ActivityItem[]>([
    {
      id: "act-1",
      type: "vehicle_entered",
      title: "Vehicle Entered Gate 2",
      description: "Vehicle plate CA-8942 validated and gate released",
      timestamp: "16:20",
    },
    {
      id: "act-2",
      type: "slot_occupied",
      title: "Parking Slot Occupied",
      description: "Sensor A-01 triggered occupancy: CA-8942",
      timestamp: "16:21",
    },
    {
      id: "act-3",
      type: "sensor_offline",
      title: "Zone C Network Loss",
      description: "Ultrasonic sensor array C-01 to C-12 timed out",
      timestamp: "16:15",
    },
    {
      id: "act-4",
      type: "reservation_created",
      title: "Reservation Created",
      description: "Booking RES-9502 created for slot B-02",
      timestamp: "15:10",
    },
    {
      id: "act-5",
      type: "payment_successful",
      title: "Stripe Payment Captured",
      description: "Invoice #INV-9284 captured $85.00",
      timestamp: "14:30",
    },
    {
      id: "act-6",
      type: "user_login",
      title: "Operator Login",
      description: "Admin Alex Rivera signed in to terminal Gate-A",
      timestamp: "14:02",
    },
    {
      id: "act-7",
      type: "sensor_connected",
      title: "Terminal Gate-A Online",
      description: "Gate barrier RFID node linked successfully",
      timestamp: "13:58",
    },
    {
      id: "act-8",
      type: "vehicle_exited",
      title: "Vehicle Exited Gate 3",
      description: "Vehicle plate US-9012 exited parking structure",
      timestamp: "12:44",
    },
    {
      id: "act-9",
      type: "slot_released",
      title: "Parking Slot Released",
      description: "Sensor B-01 cleared: spot is now open",
      timestamp: "12:45",
    },
    {
      id: "act-10",
      type: "user_created",
      title: "Operator Profile Created",
      description: "Created credentials for Attendant John",
      timestamp: "Yesterday",
    },
    {
      id: "act-11",
      type: "reservation_cancelled",
      title: "Reservation Voided",
      description: "Booking RES-9481 expired and marked void",
      timestamp: "Yesterday",
    },
    {
      id: "act-12",
      type: "payment_failed",
      title: "Billing Transaction Failed",
      description: "Stripe card transaction rejected for RES-9021",
      timestamp: "2 days ago",
    },
  ]);

  // Derived arrays for drop-downs
  const categoriesList = Array.from(new Set(notifications.map((n) => n.category)));
  const prioritiesList = Array.from(new Set(notifications.map((n) => n.priority)));
  const modulesList = Array.from(new Set(notifications.map((n) => n.sourceModule)));

  // Recalculate statistics counts dynamically
  const statsCounts = React.useMemo(() => {
    return {
      total: notifications.length,
      unread: notifications.filter((n) => !n.read).length,
      critical: notifications.filter((n) => n.priority === "critical").length,
      sensor: notifications.filter((n) => n.category === "sensor").length,
      reservation: notifications.filter((n) => n.category === "reservation").length,
      payment: notifications.filter((n) => n.category === "payment").length,
    };
  }, [notifications]);

  // Handle Mark All Read
  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  // Handle Clear Notifications
  const handleClearNotifications = () => {
    setNotifications([]);
  };

  // Drawer actions
  const handleNotificationClick = (item: NotificationItem) => {
    setSelectedNotification(item);
    setIsDrawerOpen(true);
  };

  const handleMarkRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
    // Sync current drawer detail
    setSelectedNotification((prev) => (prev && prev.id === id ? { ...prev, read: true } : prev));
  };

  const handleArchive = (id: string) => {
    // Mock archiving by deleting it from current display list
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleDelete = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Statistics selection filter override
  const handleStatsFilter = (filterType: typeof activeStatsFilter) => {
    setActiveStatsFilter(filterType);
  };

  // Filter and search computation
  const filteredNotifications = React.useMemo(() => {
    return notifications.filter((n) => {
      // 1. Search Query Check
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = n.title.toLowerCase().includes(query);
        const matchesCat = n.category.toLowerCase().includes(query);
        const matchesUser = n.relatedUser?.toLowerCase().includes(query) || false;
        const matchesVehicle = n.relatedVehicle?.toLowerCase().includes(query) || false;
        if (!matchesTitle && !matchesCat && !matchesUser && !matchesVehicle) {
          return false;
        }
      }

      // 2. Statistics Bar filter override
      if (activeStatsFilter !== "all") {
        if (activeStatsFilter === "unread" && n.read) return false;
        if (activeStatsFilter === "critical" && n.priority !== "critical") return false;
        if (activeStatsFilter === "sensor" && n.category !== "sensor") return false;
        if (activeStatsFilter === "reservation" && n.category !== "reservation") return false;
        if (activeStatsFilter === "payment" && n.category !== "payment") return false;
      }

      // 3. Filters dropdowns check
      if (filters.status !== "all") {
        const isReadFilter = filters.status === "read";
        if (n.read !== isReadFilter) return false;
      }
      if (filters.category !== "all" && n.category !== filters.category) return false;
      if (filters.priority !== "all" && n.priority !== filters.priority) return false;
      if (filters.sourceModule !== "all" && n.sourceModule !== filters.sourceModule) return false;
      
      // Simple date mapping mock check
      if (filters.date !== "all") {
        const time = n.timestamp.toLowerCase();
        if (filters.date === "today" && !time.includes("today")) return false;
        if (filters.date === "yesterday" && !time.includes("yesterday")) return false;
        if (filters.date === "last_7_days" && (time.includes("today") || time.includes("yesterday"))) {
          // keep them, otherwise filter out old absolute dates if not matching simple mocks
        }
      }

      return true;
    });
  }, [notifications, searchQuery, activeStatsFilter, filters]);

  return (
    <AppShell>
      <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto p-2 sm:p-4">
        
        {/* Page Header */}
        <PageHeader
          title="Notifications & Activity"
          breadcrumb={["Home", "Dashboard", "Notifications"]}
          actions={
            <div className="flex items-center gap-2">
              <Button
                onClick={handleMarkAllRead}
                variant="outline"
                className="rounded-xl border-slate-200 text-slate-700 text-xs font-semibold h-9 px-3 gap-1.5 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-350 dark:hover:bg-slate-900 transition-all cursor-pointer"
              >
                <CheckCheck className="h-4 w-4" />
                <span>Mark All Read</span>
              </Button>
              <Button
                onClick={handleClearNotifications}
                variant="outline"
                className="rounded-xl border-red-200/60 bg-red-500/5 text-red-600 text-xs font-semibold h-9 px-3 gap-1.5 hover:bg-red-500/10 dark:border-red-950/30 dark:text-red-400 dark:hover:bg-red-950/50 transition-all cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
                <span>Clear All</span>
              </Button>
            </div>
          }
        />

        {/* Top Statistics Cards */}
        <StatisticsCards
          stats={statsCounts}
          activeFilter={activeStatsFilter}
          onFilterSelect={handleStatsFilter}
        />

        {/* Core Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-start">
          
          {/* Left Column: Filter panel, search bar and notifications feed */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Search and Filters group */}
            <div className="space-y-3">
              <NotificationSearch value={searchQuery} onChange={setSearchQuery} />
              <NotificationFilters
                filters={filters}
                onChange={setFilters}
                categories={categoriesList}
                priorities={prioritiesList}
                sources={modulesList}
              />
            </div>

            {/* Visual Indicator of active Statistics cards filters */}
            {activeStatsFilter !== "all" && (
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-indigo-50/50 border border-indigo-100/50 text-indigo-650 dark:bg-indigo-950/20 dark:border-indigo-950/40 dark:text-indigo-400 text-xs">
                <span>
                  Filtering stream by stats card: <strong className="uppercase">{activeStatsFilter}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setActiveStatsFilter("all")}
                  className="font-bold underline ml-1 hover:text-indigo-800 dark:hover:text-indigo-300"
                >
                  Clear filter
                </button>
              </div>
            )}

            {/* Notification Stream */}
            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {filteredNotifications.length > 0 ? (
                  filteredNotifications.map((notif) => (
                    <motion.div
                      key={notif.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ duration: 0.25 }}
                    >
                      <NotificationCard
                        notification={notif}
                        onClick={() => handleNotificationClick(notif)}
                        onMarkRead={(id, e) => {
                          e.stopPropagation(); // prevent opening drawer
                          handleMarkRead(id);
                        }}
                      />
                    </motion.div>
                  ))
                ) : (
                  <EmptyState />
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Right Column: Telemetry event timeline */}
          <div className="lg:col-span-4">
            <ActivityTimeline activities={activities} />
          </div>

        </div>

        {/* Detailed context drawer */}
        <NotificationDrawer
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          notification={selectedNotification}
          onMarkRead={handleMarkRead}
          onArchive={handleArchive}
          onDelete={handleDelete}
        />

      </div>
    </AppShell>
  );
}
