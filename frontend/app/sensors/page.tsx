"use client";

import { useState, useEffect } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { SensorStats } from "@/components/sensors/sensor-stats";
import { SensorFilters } from "@/components/sensors/sensor-filters";
import { SensorTable } from "@/components/sensors/sensor-table";
import { SensorSlotsGrid } from "@/components/sensors/sensor-slots-grid";
import { SensorAnalytics } from "@/components/sensors/sensor-analytics";
import { SensorQuickActions } from "@/components/sensors/sensor-quick-actions";
import { SensorAlerts } from "@/components/sensors/sensor-alerts";
import { SensorDetailsDrawer } from "@/components/sensors/sensor-details-drawer";
import { SensorRecord } from "@/components/sensors/sensor-card";
import { CheckCircle, AlertCircle, X, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const initialSensors: SensorRecord[] = [
  {
    id: "SNR-001",
    parkingSlot: "Slot A1",
    esp32Id: "ESP32-A1-01",
    status: "Online",
    source: "Live Hardware",
    signalStrength: "94%",
    connectionStatus: "Stable",
    lastUpdated: "2s ago",
    batteryStatus: "82%",
    firmwareVersion: "1.4.2",
    wifiStatus: "Connected",
    currentReading: "Vehicle Detected",
    connectionTime: "08:45",
    healthStatus: "Excellent",
    assignedSlot: "A1",
    sensorType: "Ultrasonic",
    floor: "Floor 1",
    zone: "Zone A",
    installationDate: "2025-01-10",
    hardwareVersion: "ESP32-S3 Rev 1.0",
    macAddress: "3C:61:05:14:8A:E0",
    temperature: "24.2 °C",
    voltage: "3.28 V",
    connectionQuality: "Excellent"
  },
  {
    id: "SNR-002",
    parkingSlot: "Slot A2",
    esp32Id: "ESP32-A2-01",
    status: "Online",
    source: "Live Hardware",
    signalStrength: "90%",
    connectionStatus: "Stable",
    lastUpdated: "5s ago",
    batteryStatus: "78%",
    firmwareVersion: "1.4.2",
    wifiStatus: "Connected",
    currentReading: "Vehicle Detected",
    connectionTime: "08:50",
    healthStatus: "Excellent",
    assignedSlot: "A2",
    sensorType: "Ultrasonic",
    floor: "Floor 1",
    zone: "Zone A",
    installationDate: "2025-01-12",
    hardwareVersion: "ESP32-S3 Rev 1.0",
    macAddress: "3C:61:05:14:8A:E4",
    temperature: "24.5 °C",
    voltage: "3.31 V",
    connectionQuality: "Excellent"
  },
  {
    id: "SNR-003",
    parkingSlot: "Slot B3",
    esp32Id: "ESP32-B3-01",
    status: "Warning",
    source: "Simulation",
    signalStrength: "72%",
    connectionStatus: "Intermittent",
    lastUpdated: "18s ago",
    batteryStatus: "64%",
    firmwareVersion: "1.3.8",
    wifiStatus: "Connected",
    currentReading: "Awaiting Detection",
    connectionTime: "09:05",
    healthStatus: "Monitor",
    assignedSlot: "B3",
    sensorType: "Geomagnetic",
    floor: "Floor 1",
    zone: "Zone B",
    installationDate: "2024-12-05",
    hardwareVersion: "ESP32-WROOM-32D",
    macAddress: "24:0A:C4:8B:58:AA",
    temperature: "26.1 °C",
    voltage: "3.12 V",
    connectionQuality: "Fair"
  },
  {
    id: "SNR-004",
    parkingSlot: "Slot C4",
    esp32Id: "ESP32-C4-01",
    status: "Offline",
    source: "Simulation",
    signalStrength: "0%",
    connectionStatus: "Lost",
    lastUpdated: "2m ago",
    batteryStatus: "21%",
    firmwareVersion: "1.3.5",
    wifiStatus: "Disconnected",
    currentReading: "No Data",
    connectionTime: "07:30",
    healthStatus: "Critical",
    assignedSlot: "C4",
    sensorType: "Ultrasonic",
    floor: "Floor 2",
    zone: "Zone C",
    installationDate: "2024-11-20",
    hardwareVersion: "ESP32-WROOM-32D",
    macAddress: "24:0A:C4:8B:5C:BF",
    temperature: "18.8 °C",
    voltage: "2.85 V",
    connectionQuality: "Poor"
  },
  {
    id: "SNR-005",
    parkingSlot: "Slot D5",
    esp32Id: "ESP32-D5-01",
    status: "Updating",
    source: "Simulation",
    signalStrength: "81%",
    connectionStatus: "Updating",
    lastUpdated: "11s ago",
    batteryStatus: "73%",
    firmwareVersion: "1.4.3",
    wifiStatus: "Connected",
    currentReading: "Firmware Sync",
    connectionTime: "09:20",
    healthStatus: "Optimizing",
    assignedSlot: "D5",
    sensorType: "Camera",
    floor: "Floor 2",
    zone: "Zone D",
    installationDate: "2025-02-01",
    hardwareVersion: "ESP32-CAM-MB",
    macAddress: "40:22:D8:1A:F9:3B",
    temperature: "28.5 °C",
    voltage: "3.22 V",
    connectionQuality: "Stable"
  },
  {
    id: "SNR-006",
    parkingSlot: "Slot E6",
    esp32Id: "ESP32-E6-01",
    status: "Maintenance",
    source: "Simulation",
    signalStrength: "56%",
    connectionStatus: "Maintenance",
    lastUpdated: "45m ago",
    batteryStatus: "48%",
    firmwareVersion: "1.2.9",
    wifiStatus: "Connected",
    currentReading: "Scheduled Calibration",
    connectionTime: "06:00",
    healthStatus: "Maintenance",
    assignedSlot: "E6",
    sensorType: "Ultrasonic",
    floor: "Floor 3",
    zone: "Zone E",
    installationDate: "2024-09-15",
    hardwareVersion: "ESP32-S3 Rev 1.0",
    macAddress: "3C:61:05:14:9A:12",
    temperature: "25.0 °C",
    voltage: "3.01 V",
    connectionQuality: "Fair"
  },
  {
    id: "SNR-007",
    parkingSlot: "Slot A3",
    esp32Id: "ESP32-A3-01",
    status: "Online",
    source: "Live Hardware",
    signalStrength: "96%",
    connectionStatus: "Stable",
    lastUpdated: "1s ago",
    batteryStatus: "94%",
    firmwareVersion: "1.4.2",
    wifiStatus: "Connected",
    currentReading: "Available",
    connectionTime: "08:40",
    healthStatus: "Excellent",
    assignedSlot: "A3",
    sensorType: "Ultrasonic",
    floor: "Floor 1",
    zone: "Zone A",
    installationDate: "2025-01-18",
    hardwareVersion: "ESP32-S3 Rev 1.0",
    macAddress: "3C:61:05:14:8B:C1",
    temperature: "23.8 °C",
    voltage: "3.35 V",
    connectionQuality: "Excellent"
  },
  {
    id: "SNR-008",
    parkingSlot: "Slot B4",
    esp32Id: "ESP32-B4-01",
    status: "Online",
    source: "Live Hardware",
    signalStrength: "88%",
    connectionStatus: "Stable",
    lastUpdated: "4s ago",
    batteryStatus: "89%",
    firmwareVersion: "1.4.2",
    wifiStatus: "Connected",
    currentReading: "Available",
    connectionTime: "08:55",
    healthStatus: "Excellent",
    assignedSlot: "B4",
    sensorType: "Geomagnetic",
    floor: "Floor 1",
    zone: "Zone B",
    installationDate: "2025-01-20",
    hardwareVersion: "ESP32-WROOM-32D",
    macAddress: "24:0A:C4:8B:60:DE",
    temperature: "24.9 °C",
    voltage: "3.30 V",
    connectionQuality: "Excellent"
  }
];

export default function SensorsPage() {
  const [loading, setLoading] = useState(true);
  const [sensors, setSensors] = useState<SensorRecord[]>(initialSensors);
  const [selectedSensor, setSelectedSensor] = useState<SensorRecord | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" | "error" } | null>(null);

  // Filter States
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [floorFilter, setFloorFilter] = useState("All");
  const [zoneFilter, setZoneFilter] = useState("All");

  // Load simulator
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const triggerToast = (message: string, type: "success" | "info" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSelectSensor = (sensor: SensorRecord) => {
    setSelectedSensor(sensor);
    setDrawerOpen(true);
  };

  const handleRestart = (id: string) => {
    triggerToast(`Sensor ${id} restart command issued.`, "info");
    setSensors(prev =>
      prev.map(s => s.id === id ? { ...s, status: "Updating", lastUpdated: "Just now" } : s)
    );
    setTimeout(() => {
      setSensors(prev =>
        prev.map(s => s.id === id ? { ...s, status: "Online", lastUpdated: "Just now" } : s)
      );
      triggerToast(`Sensor ${id} is back online.`, "success");
    }, 2500);
  };

  const handleCalibrate = (id: string) => {
    triggerToast(`Sensor ${id} ultrasonic calibration in progress.`, "info");
    setSensors(prev =>
      prev.map(s => s.id === id ? { ...s, healthStatus: "Optimizing" } : s)
    );
    setTimeout(() => {
      setSensors(prev =>
        prev.map(s => s.id === id ? { ...s, healthStatus: "Excellent" } : s)
      );
      triggerToast(`Sensor ${id} calibration thresholds verified.`, "success");
    }, 2000);
  };

  const handleRemove = (id: string) => {
    setSensors(prev => prev.filter(s => s.id !== id));
    triggerToast(`Sensor ${id} was decommissioned from network.`, "error");
  };

  // Quick Action Callbacks
  const handleAddSensor = () => {
    const nextIdNum = sensors.length + 1;
    const newId = `SNR-0${nextIdNum < 10 ? "0" + nextIdNum : nextIdNum}`;
    const newSensor: SensorRecord = {
      id: newId,
      parkingSlot: `Slot F${nextIdNum}`,
      esp32Id: `ESP32-F${nextIdNum}-01`,
      status: "Online",
      source: "Live Hardware",
      signalStrength: "88%",
      connectionStatus: "Stable",
      lastUpdated: "Just now",
      batteryStatus: "99%",
      firmwareVersion: "1.4.2",
      wifiStatus: "Connected",
      currentReading: "Available",
      connectionTime: "09:30",
      healthStatus: "Excellent",
      assignedSlot: `F${nextIdNum}`,
      sensorType: "Ultrasonic",
      floor: "Floor 1",
      zone: "Zone A",
      installationDate: "2026-07-29",
      hardwareVersion: "ESP32-S3 Rev 1.0",
      macAddress: `3C:61:05:14:8B:${nextIdNum}F`,
      temperature: "24.0 °C",
      voltage: "3.33 V",
      connectionQuality: "Excellent"
    };

    setSensors(prev => [...prev, newSensor]);
    triggerToast(`Configured new slot sensor node: ${newId}.`, "success");
  };

  const handleRemoveSensor = () => {
    if (sensors.length > 0) {
      const last = sensors[sensors.length - 1];
      handleRemove(last.id);
    }
  };

  const handleRestartAll = () => {
    triggerToast("Broadcasting restart pulse to all local nodes.", "info");
  };

  const handleUpdateFirmwareAll = () => {
    triggerToast("Pushing firmware OTA package v1.4.4 to warning/updating nodes.", "info");
  };

  const handleCalibrateAll = () => {
    triggerToast("Triggering full calibration pass on Floor 1 & 2 nodes.", "info");
  };

  const handleExport = () => {
    triggerToast("Exporting sensor log register. CSV downloaded.", "success");
    const header = "Sensor ID,Slot,Status,Battery,Signal,Firmware\n";
    const rows = sensors.map(s => `${s.id},${s.parkingSlot},${s.status},${s.batteryStatus},${s.signalStrength},${s.firmwareVersion}`).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `sensor_network_report.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtered List Computation
  const filteredSensors = sensors.filter(sensor => {
    const matchesSearch =
      sensor.id.toLowerCase().includes(search.toLowerCase()) ||
      sensor.parkingSlot.toLowerCase().includes(search.toLowerCase()) ||
      sensor.esp32Id.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === "All" || sensor.status === statusFilter;
    const matchesType = typeFilter === "All" || (sensor.sensorType || "Ultrasonic") === typeFilter;
    const matchesFloor = floorFilter === "All" || (sensor.floor || "Floor 1") === floorFilter;
    const matchesZone = zoneFilter === "All" || (sensor.zone || "Zone A") === zoneFilter;

    return matchesSearch && matchesStatus && matchesType && matchesFloor && matchesZone;
  });

  // Calculate Stat values
  const totalCount = sensors.length;
  const activeCount = sensors.filter(s => s.status === "Online").length;
  const offlineCount = sensors.filter(s => s.status === "Offline").length;
  const faultyCount = sensors.filter(s => s.status === "Warning" || s.status === "Maintenance").length;
  const avgBattery = Math.round(
    sensors.reduce((acc, curr) => acc + parseInt(curr.batteryStatus || "0"), 0) / (totalCount || 1)
  );

  if (loading) {
    return (
      <AppShell>
        <div className="space-y-6 animate-pulse">
          {/* Title Skeleton */}
          <div className="flex flex-col gap-2">
            <div className="h-8 w-60 bg-slate-800 rounded-xl" />
            <div className="h-4 w-96 bg-slate-800 rounded-xl" />
          </div>

          {/* Stats Skeletons */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-28 bg-slate-900/60 border border-slate-800/80 rounded-2xl" />
            ))}
          </div>

          {/* Filters Skeleton */}
          <div className="h-16 bg-slate-900/60 border border-slate-800/80 rounded-2xl" />

          {/* Grid Layout skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 h-96 bg-slate-900/60 border border-slate-800/80 rounded-2xl" />
            <div className="lg:col-span-4 h-96 bg-slate-900/60 border border-slate-800/80 rounded-2xl" />
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6 pb-12">
        {/* Title Section */}
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
            <Sparkles className="h-7 w-7 text-cyan-400" />
            IoT Sensor Networks
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Monitor sensor battery capacity, telemetry diagnostics, calibrate nodes, and manage live parking statuses.
          </p>
        </div>

        {/* 1. Summary Cards */}
        <SensorStats
          total={totalCount}
          active={activeCount}
          offline={offlineCount}
          faulty={faultyCount}
          batteryAvg={avgBattery}
          lastSync={new Date().toLocaleTimeString()}
        />

        {/* 2. Quick Actions Panel */}
        <SensorQuickActions
          onAdd={handleAddSensor}
          onRemove={handleRemoveSensor}
          onRestartAll={handleRestartAll}
          onUpdateFirmwareAll={handleUpdateFirmwareAll}
          onCalibrateAll={handleCalibrateAll}
          onExport={handleExport}
        />

        {/* 3. Live Visual Parking Slot occupancy Status Grid */}
        <SensorSlotsGrid
          sensors={sensors}
          onSelectSlot={handleSelectSensor}
        />

        {/* 4. Filters & Table list view */}
        <div className="space-y-4">
          <SensorFilters
            search={search}
            onSearchChange={setSearch}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            typeFilter={typeFilter}
            onTypeFilterChange={setTypeFilter}
            floorFilter={floorFilter}
            onFloorFilterChange={setFloorFilter}
            zoneFilter={zoneFilter}
            onZoneFilterChange={setZoneFilter}
          />

          <SensorTable
            sensors={filteredSensors}
            onSelect={handleSelectSensor}
            onRestart={handleRestart}
            onCalibrate={handleCalibrate}
            onRemove={handleRemove}
          />
        </div>

        {/* 5. Charts Analytics & Reports section */}
        <SensorAnalytics />

        {/* 6. Alerts diagnostic logs and live activity feed */}
        <SensorAlerts />
      </div>

      {/* Details Drawer */}
      <SensorDetailsDrawer
        sensor={selectedSensor}
        open={drawerOpen}
        onClose={() => {
          setDrawerOpen(false);
          setSelectedSensor(null);
        }}
        onRestart={handleRestart}
        onCalibrate={handleCalibrate}
      />

      {/* Floating Status Notification Alerts Banner */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3.5 rounded-xl border shadow-2xl backdrop-blur-md max-w-sm"
            style={{
              backgroundColor:
                toast.type === "success" ? "rgba(16, 185, 129, 0.15)" :
                  toast.type === "error" ? "rgba(239, 68, 68, 0.15)" : "rgba(6, 182, 212, 0.15)",
              borderColor:
                toast.type === "success" ? "rgba(16, 185, 129, 0.3)" :
                  toast.type === "error" ? "rgba(239, 68, 68, 0.3)" : "rgba(6, 182, 212, 0.3)",
              color:
                toast.type === "success" ? "#34d399" :
                  toast.type === "error" ? "#f87171" : "#22d3ee",
            }}
          >
            {toast.type === "success" && <CheckCircle className="h-5 w-5 shrink-0" />}
            {toast.type === "error" && <AlertCircle className="h-5 w-5 shrink-0" />}
            {toast.type === "info" && <Sparkles className="h-5 w-5 shrink-0" />}

            <p className="text-sm font-medium text-slate-100 pr-4">{toast.message}</p>

            <button
              onClick={() => setToast(null)}
              className="text-slate-400 hover:text-white transition-colors p-0.5 ml-auto"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </AppShell>
  );
}
