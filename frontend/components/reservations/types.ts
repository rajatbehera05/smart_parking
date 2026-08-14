export type ReservationStatus = "Active" | "Upcoming" | "Completed" | "Cancelled" | "Expired";
export type PaymentStatus = "Paid" | "Pending" | "Failed";

export type ReservationRecord = {
    id: string;
    customerName: string;
    phoneNumber: string;
    email: string;
    vehicleNumber: string;
    vehicleType: string;
    reservedSlot: string;
    parkingZone: string;
    reservationDate: string;
    arrivalTime: string;
    exitTime: string;
    duration: string;
    expectedDuration: string;
    status: ReservationStatus;
    paymentStatus: PaymentStatus;
    specialNotes: string;
};

export const mockReservations: ReservationRecord[] = [
    {
        id: "RSV-1042",
        customerName: "Amelia Hart",
        phoneNumber: "+1 555 0148",
        email: "amelia.hart@example.com",
        vehicleNumber: "ABC-1024",
        vehicleType: "EV",
        reservedSlot: "A-12",
        parkingZone: "North Deck",
        reservationDate: "2026-07-22",
        arrivalTime: "08:30",
        exitTime: "18:00",
        duration: "9h 30m",
        expectedDuration: "9h",
        status: "Active",
        paymentStatus: "Paid",
        specialNotes: "EV charging requested.",
    },
    {
        id: "RSV-1043",
        customerName: "Noah Singh",
        phoneNumber: "+1 555 0184",
        email: "noah.s@example.com",
        vehicleNumber: "XYZ-771",
        vehicleType: "Sedan",
        reservedSlot: "B-04",
        parkingZone: "South Deck",
        reservationDate: "2026-07-24",
        arrivalTime: "10:00",
        exitTime: "—",
        duration: "4h",
        expectedDuration: "4h",
        status: "Upcoming",
        paymentStatus: "Pending",
        specialNotes: "Customer requested a shaded spot.",
    },
    {
        id: "RSV-1044",
        customerName: "Mina Alvarez",
        phoneNumber: "+1 555 0102",
        email: "mina@parkio.io",
        vehicleNumber: "KLM-220",
        vehicleType: "SUV",
        reservedSlot: "C-08",
        parkingZone: "Executive Floor",
        reservationDate: "2026-07-18",
        arrivalTime: "07:15",
        exitTime: "19:30",
        duration: "12h 15m",
        expectedDuration: "12h",
        status: "Completed",
        paymentStatus: "Paid",
        specialNotes: "VIP guest handling requested.",
    },
    {
        id: "RSV-1045",
        customerName: "Darren Cole",
        phoneNumber: "+1 555 0193",
        email: "darren.cole@example.com",
        vehicleNumber: "PQR-899",
        vehicleType: "Compact",
        reservedSlot: "D-02",
        parkingZone: "West Lot",
        reservationDate: "2026-07-16",
        arrivalTime: "16:45",
        exitTime: "—",
        duration: "1h 20m",
        expectedDuration: "2h",
        status: "Cancelled",
        paymentStatus: "Failed",
        specialNotes: "Booking cancelled by customer.",
    },
    {
        id: "RSV-1046",
        customerName: "Sofia King",
        phoneNumber: "+1 555 0160",
        email: "sofia.k@example.com",
        vehicleNumber: "VWX-567",
        vehicleType: "Van",
        reservedSlot: "A-07",
        parkingZone: "North Deck",
        reservationDate: "2026-07-12",
        arrivalTime: "09:40",
        exitTime: "11:20",
        duration: "1h 40m",
        expectedDuration: "2h",
        status: "Expired",
        paymentStatus: "Pending",
        specialNotes: "No-show after 15-minute grace period.",
    },
];
