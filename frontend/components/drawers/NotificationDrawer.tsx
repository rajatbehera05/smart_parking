"use client";

import { X, Check, Trash2, Archive, Calendar, User, Car, MapPin, Radio } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CategoryBadge } from "../notifications/CategoryBadge";
import { PriorityBadge } from "../notifications/PriorityBadge";
import { Button } from "@/components/ui/button";
import { NotificationItem } from "../notifications/NotificationCard";

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notification: NotificationItem | null;
  onMarkRead: (id: string) => void;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
}

export function NotificationDrawer({
  isOpen,
  onClose,
  notification,
  onMarkRead,
  onArchive,
  onDelete,
}: NotificationDrawerProps) {
  if (!notification) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          
          {/* Backdrop blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 350, damping: 35 }}
            className="relative h-full w-full max-w-md border-l border-slate-200 bg-white p-6 shadow-2xl flex flex-col justify-between dark:border-slate-800 dark:bg-slate-950"
          >
            
            {/* Top Header */}
            <div>
              <div className="flex items-center justify-between pb-3 mb-5 border-b border-slate-100 dark:border-slate-800">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
                    Alert ID: {notification.id}
                  </span>
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
                    Alert Specifications
                  </h3>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-900 dark:hover:text-slate-200 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Main Info Blocks */}
              <div className="space-y-5">
                
                {/* Title */}
                <div className="space-y-1">
                  <h2 className="text-lg font-black text-slate-900 dark:text-slate-50 leading-tight">
                    {notification.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <CategoryBadge category={notification.category} />
                    <PriorityBadge priority={notification.priority} />
                  </div>
                </div>

                {/* Description Box */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/80">
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {notification.description}
                  </p>
                </div>

                {/* Metadata Grid parameters */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Incident Context
                  </h4>

                  <div className="grid grid-cols-1 gap-2.5 text-xs">
                    
                    {/* Source Module */}
                    <MetadataRow
                      icon={<Radio />}
                      label="Source Module"
                      value={notification.sourceModule}
                    />

                    {/* Timestamp */}
                    <MetadataRow
                      icon={<Calendar />}
                      label="Logged At"
                      value={notification.timestamp}
                    />

                    {/* Related User */}
                    {notification.relatedUser && (
                      <MetadataRow
                        icon={<User />}
                        label="Associated Personnel"
                        value={notification.relatedUser}
                      />
                    )}

                    {/* Related Vehicle */}
                    {notification.relatedVehicle && (
                      <MetadataRow
                        icon={<Car />}
                        label="Associated Vehicle"
                        value={notification.relatedVehicle}
                        valueClass="font-mono bg-slate-100 dark:bg-slate-900 px-1.5 py-0.5 rounded border border-slate-200/50 dark:border-slate-800"
                      />
                    )}

                    {/* Related Parking Slot */}
                    {notification.relatedParkingSlot && (
                      <MetadataRow
                        icon={<MapPin />}
                        label="Target Parking Slot"
                        value={notification.relatedParkingSlot}
                        valueClass="font-semibold text-indigo-600 dark:text-indigo-400 font-mono"
                      />
                    )}

                  </div>
                </div>

              </div>
            </div>

            {/* Bottom Actions footer */}
            <div className="flex gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
              
              {/* Mark Read */}
              {!notification.read && (
                <Button
                  onClick={() => {
                    onMarkRead(notification.id);
                    onClose();
                  }}
                  className="flex-1 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold h-9 px-3 gap-1.5 active:scale-[0.98] transition-all dark:bg-indigo-500 dark:hover:bg-indigo-400"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Mark Read</span>
                </Button>
              )}

              {/* Archive */}
              <Button
                onClick={() => {
                  onArchive(notification.id);
                  onClose();
                }}
                variant="outline"
                className="flex-1 rounded-xl border-slate-200 text-slate-700 text-xs font-semibold h-9 px-3 gap-1.5 hover:bg-slate-50 active:scale-[0.98] transition-all dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900"
              >
                <Archive className="h-3.5 w-3.5" />
                <span>Archive</span>
              </Button>

              {/* Delete */}
              <Button
                onClick={() => {
                  onDelete(notification.id);
                  onClose();
                }}
                variant="outline"
                className="rounded-xl border-red-200/60 bg-red-500/5 text-red-600 text-xs font-semibold h-9 px-3 gap-1.5 hover:bg-red-500/10 active:scale-[0.98] transition-all dark:border-red-950/40 dark:text-red-400 dark:hover:bg-red-950/60"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Delete</span>
              </Button>

            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface MetadataRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  valueClass?: string;
}

function MetadataRow({ icon, label, value, valueClass }: MetadataRowProps) {
  return (
    <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50/50 dark:bg-slate-900/10 border border-slate-100/50 dark:border-slate-900/30">
      <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 [&_svg]:size-3.5">
        {icon}
        <span className="font-medium text-slate-500 dark:text-slate-400">{label}</span>
      </div>
      <span className={valueClass || "font-semibold text-slate-800 dark:text-slate-200"}>
        {value}
      </span>
    </div>
  );
}

export default NotificationDrawer;
