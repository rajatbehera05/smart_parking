import { AnimatePresence, motion } from "framer-motion";
import { Mail, Phone, UserRound, CarFront, CircleAlert } from "lucide-react";
import type { ReservationRecord } from "@/components/reservations/types";
import { ReservationStatusBadge } from "@/components/reservations/reservation-status-badge";
import { Button } from "@/components/ui/button";

type ReservationDrawerProps = {
  reservation: ReservationRecord | null;
  open: boolean;
  onClose: () => void;
};

export function ReservationDrawer({ reservation, open, onClose }: ReservationDrawerProps) {
  if (!reservation) return null;

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm" onClick={onClose} />
          <motion.aside initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 220, damping: 24 }} className="fixed right-0 top-0 z-50 flex h-full w-full max-w-xl flex-col border-l border-slate-800 bg-slate-950/95 p-6 shadow-[0_0_60px_rgba(2,6,23,0.45)]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-400">Reservation Details</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">{reservation.id}</h3>
              </div>
              <Button variant="ghost" className="text-slate-300 hover:bg-slate-800" onClick={onClose}>Close</Button>
            </div>

            <div className="mt-6 grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-slate-400">Customer</p>
                <div className="mt-2 flex items-center gap-2 text-white">
                  <UserRound className="h-4 w-4 text-cyan-400" />
                  {reservation.customerName}
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-400">Phone</p>
                <div className="mt-2 flex items-center gap-2 text-white">
                  <Phone className="h-4 w-4 text-cyan-400" />
                  {reservation.phoneNumber}
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-400">Email</p>
                <div className="mt-2 flex items-center gap-2 text-white">
                  <Mail className="h-4 w-4 text-cyan-400" />
                  {reservation.email}
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-400">Vehicle</p>
                <div className="mt-2 flex items-center gap-2 text-white">
                  <CarFront className="h-4 w-4 text-cyan-400" />
                  {reservation.vehicleNumber} • {reservation.vehicleType}
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-slate-400">Reserved Slot</p>
                <p className="mt-2 font-medium text-white">{reservation.reservedSlot}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Parking Zone</p>
                <p className="mt-2 font-medium text-white">{reservation.parkingZone}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Reservation Date</p>
                <p className="mt-2 font-medium text-white">{reservation.reservationDate}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Arrival Time</p>
                <p className="mt-2 font-medium text-white">{reservation.arrivalTime}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Exit Time</p>
                <p className="mt-2 font-medium text-white">{reservation.exitTime}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Duration</p>
                <p className="mt-2 font-medium text-white">{reservation.duration}</p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-slate-400">Payment Status</p>
                <div className="mt-2"><ReservationStatusBadge status={reservation.paymentStatus} variant="payment" /></div>
              </div>
              <div>
                <p className="text-sm text-slate-400">Reservation Status</p>
                <div className="mt-2"><ReservationStatusBadge status={reservation.status} /></div>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <div className="flex items-center gap-2 text-white">
                <CircleAlert className="h-4 w-4 text-cyan-400" />
                Special Notes
              </div>
              <p className="mt-3 text-sm text-slate-400">{reservation.specialNotes}</p>
            </div>

            <div className="mt-auto flex flex-wrap gap-3 border-t border-slate-800 pt-6">
              <Button className="bg-cyan-500 text-slate-950 hover:bg-cyan-400">Generate Receipt</Button>
              <Button variant="outline" className="border-slate-800 bg-slate-950/60 text-slate-200 hover:bg-slate-800">Edit</Button>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
