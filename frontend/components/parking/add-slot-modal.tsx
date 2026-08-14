"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Layers, MapPin, Radio, CarFront } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ParkingSlot } from "./parking-card";

type AddSlotModalProps = {
  open: boolean;
  onClose: () => void;
  onAdd: (slot: ParkingSlot) => void;
};

const zones = ["Zone A", "Zone B", "Zone C", "Zone D", "Zone E"];
const floors = ["Ground Floor", "First Floor", "Second Floor", "Third Floor"];
const vehicleTypes = ["Car", "SUV", "EV", "Motorcycle", "Van"];

export function AddSlotModal({ open, onClose, onAdd }: AddSlotModalProps) {
  const [id, setId] = useState("");
  const [zone, setZone] = useState(zones[0]);
  const [floor, setFloor] = useState(floors[0]);
  const [vehicleTypeAllowed, setVehicleTypeAllowed] = useState(vehicleTypes[0]);
  const [sensorId, setSensorId] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!id.trim()) {
      setError("Slot number is required.");
      return;
    }
    if (!sensorId.trim()) {
      setError("Sensor ID is required.");
      return;
    }

    const newSlot: ParkingSlot = {
      id: id.trim().toUpperCase(),
      zone,
      floor,
      sensorId: sensorId.trim().toUpperCase(),
      status: "Available",
      lastUpdated: "Just now",
      vehicleTypeAllowed,
      notes: notes.trim() || `Standard slot for ${vehicleTypeAllowed}.`,
    };

    onAdd(newSlot);

    // Reset form fields
    setId("");
    setZone(zones[0]);
    setFloor(floors[0]);
    setVehicleTypeAllowed(vehicleTypes[0]);
    setSensorId("");
    setNotes("");

    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm dark:bg-slate-950/80"
            onClick={onClose}
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950 dark:shadow-cyan-500/5 md:p-8"
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute right-4 top-4 rounded-full border border-slate-800 bg-slate-900/50 p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition-all"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                  <Plus className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Add Parking Slot</h3>
                  <p className="text-xs text-slate-400">Configure and register a new slot in the system.</p>
                </div>
              </div>

              {error && (
                <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {/* Slot Number */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Slot Number
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. A-11"
                      value={id}
                      onChange={(e) => setId(e.target.value)}
                      className="flex h-10 w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-white placeholder:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/20 focus-visible:border-cyan-500 transition-all"
                    />
                  </div>

                  {/* Sensor ID */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Sensor ID
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. SNS-1051"
                      value={sensorId}
                      onChange={(e) => setSensorId(e.target.value)}
                      className="flex h-10 w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-white placeholder:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/20 focus-visible:border-cyan-500 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Zone */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-cyan-400" /> Zone
                    </label>
                    <select
                      value={zone}
                      onChange={(e) => setZone(e.target.value)}
                      className="w-full h-10 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/20 focus-visible:border-cyan-500 transition-all outline-none"
                    >
                      {zones.map((z) => (
                        <option key={z} value={z}>{z}</option>
                      ))}
                    </select>
                  </div>

                  {/* Floor */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                      <Layers className="h-3 w-3 text-cyan-400" /> Floor
                    </label>
                    <select
                      value={floor}
                      onChange={(e) => setFloor(e.target.value)}
                      className="w-full h-10 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/20 focus-visible:border-cyan-500 transition-all outline-none"
                    >
                      {floors.map((f) => (
                        <option key={f} value={f}>{f}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Vehicle Type */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                    <CarFront className="h-3 w-3 text-cyan-400" /> Vehicle Type Allowed
                  </label>
                  <select
                    value={vehicleTypeAllowed}
                    onChange={(e) => setVehicleTypeAllowed(e.target.value)}
                    className="w-full h-10 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/20 focus-visible:border-cyan-500 transition-all outline-none"
                  >
                    {vehicleTypes.map((vt) => (
                      <option key={vt} value={vt}>{vt}</option>
                    ))}
                  </select>
                </div>

                {/* Notes */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Notes / Comments
                  </label>
                  <textarea
                    placeholder="Provide slot instructions or sensor health notes..."
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-xl border border-slate-800 bg-slate-900 p-3 text-sm text-white placeholder:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/20 focus-visible:border-cyan-500 transition-all resize-none outline-none"
                  />
                </div>

                {/* Actions */}
                <div className="mt-6 flex gap-3 justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onClose}
                    className="border-slate-800 bg-transparent text-slate-300 hover:bg-slate-900 hover:text-white"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="bg-cyan-500 text-slate-950 hover:bg-cyan-400"
                  >
                    Register Slot
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
