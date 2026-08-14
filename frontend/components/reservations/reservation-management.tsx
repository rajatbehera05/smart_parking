"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CalendarClock, CheckCircle2, Clock3, Sparkles, XCircle } from "lucide-react";
import { StatCard } from "@/components/cards/stat-card";
import { ReservationCalendar } from "@/components/reservations/reservation-calendar";
import { ReservationCard } from "@/components/reservations/reservation-card";
import { ReservationDrawer } from "@/components/reservations/reservation-drawer";
import { ReservationFilters } from "@/components/reservations/reservation-filters";
import { ReservationModal } from "@/components/reservations/reservation-modal";
import { ReservationPageHeader } from "@/components/reservations/reservation-page-header";
import { ReservationTable } from "@/components/reservations/reservation-table";
import { ReservationTimeline } from "@/components/reservations/reservation-timeline";
import { mockReservations, type ReservationRecord, type ReservationStatus, type PaymentStatus } from "@/components/reservations/types";

export function ReservationManagement() {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    status: "All" as ReservationStatus | "All",
    paymentStatus: "All" as PaymentStatus | "All",
    parkingZone: "All",
    reservationDate: "",
  });
  const [selectedReservation, setSelectedReservation] = useState<ReservationRecord | null>(mockReservations[0]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const filteredReservations = useMemo(() => {
    const searchQuery = search.toLowerCase();

    return mockReservations.filter((reservation) => {
      const matchesSearch =
        reservation.id.toLowerCase().includes(searchQuery) ||
        reservation.vehicleNumber.toLowerCase().includes(searchQuery) ||
        reservation.customerName.toLowerCase().includes(searchQuery) ||
        reservation.phoneNumber.toLowerCase().includes(searchQuery);

      const matchesStatus = filters.status === "All" || reservation.status === filters.status;
      const matchesPayment = filters.paymentStatus === "All" || reservation.paymentStatus === filters.paymentStatus;
      const matchesZone = filters.parkingZone === "All" || reservation.parkingZone === filters.parkingZone;
      const matchesDate = !filters.reservationDate || reservation.reservationDate === filters.reservationDate;

      return matchesSearch && matchesStatus && matchesPayment && matchesZone && matchesDate;
    });
  }, [filters, search]);

  const stats = [
    { title: "Total Reservations", value: mockReservations.length.toString(), description: "All reservations in system", change: "+12%", trend: "up" as const, icon: CalendarClock, accent: "text-cyan-400" },
    { title: "Active Reservations", value: mockReservations.filter((reservation) => reservation.status === "Active").length.toString(), description: "Currently checked in", change: "+4%", trend: "up" as const, icon: Sparkles, accent: "text-emerald-400" },
    { title: "Upcoming Reservations", value: mockReservations.filter((reservation) => reservation.status === "Upcoming").length.toString(), description: "Scheduled for later", change: "+8%", trend: "up" as const, icon: Clock3, accent: "text-violet-400" },
    { title: "Completed Reservations", value: mockReservations.filter((reservation) => reservation.status === "Completed").length.toString(), description: "Finished stays", change: "+2%", trend: "stable" as const, icon: CheckCircle2, accent: "text-slate-200" },
    { title: "Cancelled Reservations", value: mockReservations.filter((reservation) => reservation.status === "Cancelled").length.toString(), description: "Canceled orders", change: "-1%", trend: "down" as const, icon: XCircle, accent: "text-rose-400" },
    { title: "Reservation Success Rate", value: "82%", description: "Confirmed vs. completed", change: "+5%", trend: "up" as const, icon: Sparkles, accent: "text-cyan-400" },
  ];

  const handleFilterChange = (key: string, value: string) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const handleAction = (action: string, reservation: ReservationRecord) => {
    if (action === "edit") {
      setSelectedReservation(reservation);
      setDrawerOpen(true);
      return;
    }
    if (action === "cancel") {
      setSelectedReservation(reservation);
      setDrawerOpen(true);
      return;
    }
    if (action === "delete") {
      setSelectedReservation(reservation);
      setDrawerOpen(true);
      return;
    }
    setSelectedReservation(reservation);
    setDrawerOpen(true);
  };

  return (
    <div className="space-y-6">
      <ReservationPageHeader
        searchValue={search}
        onSearchChange={setSearch}
        onOpenFilters={() => setFilters((current) => ({ ...current, status: current.status }))}
        onOpenModal={() => setModalOpen(true)}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {stats.map((card, index) => (
          <motion.div key={card.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: index * 0.04 }}>
            <StatCard {...card} />
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }} className="rounded-[28px] border border-slate-800/80 bg-slate-900/70 p-4 shadow-[0_16px_60px_rgba(2,6,23,0.4)] backdrop-blur-xl sm:p-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-white">Booking Operations</p>
            <p className="text-sm text-slate-400">Search, filter, and manage reservation records across zones.</p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-950/60 px-3 py-2 text-sm text-slate-400">
            <CalendarClock className="h-4 w-4 text-cyan-400" />
            <span>{filteredReservations.length} matching reservations</span>
          </div>
        </div>

        <ReservationFilters filters={filters} onFilterChange={handleFilterChange} />

        <div className="mt-6 hidden lg:block">
          <ReservationTable
            reservations={filteredReservations}
            onSelectReservation={(reservation) => {
              setSelectedReservation(reservation);
              setDrawerOpen(true);
            }}
            onAction={handleAction}
          />
        </div>

        <div className="mt-6 grid gap-4 lg:hidden">
          {filteredReservations.map((reservation) => (
            <ReservationCard key={reservation.id} reservation={reservation} onSelect={(item) => {
              setSelectedReservation(item);
              setDrawerOpen(true);
            }} />
          ))}
        </div>
      </motion.div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <ReservationCalendar reservations={filteredReservations} />
        <ReservationTimeline reservations={filteredReservations} />
      </div>

      <ReservationDrawer reservation={selectedReservation} open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <ReservationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
