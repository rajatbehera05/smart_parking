export type PaymentStatus = "Paid" | "Pending" | "Failed" | "Refunded";

export type PaymentMethod =
  | "Cash"
  | "UPI"
  | "Credit Card"
  | "Debit Card"
  | "Wallet";

export interface Payment {
  id: string;
  transactionId: string;
  vehicleNumber: string;
  customerName: string;
  parkingSlot: string;
  entryTime: string; // ISO
  exitTime?: string; // ISO
  durationMinutes?: number;
  amount: number;
  tax: number;
  discount: number;
  paymentMethod: PaymentMethod;
  status: PaymentStatus;
  transactionDate: string; // ISO
  receiptNumber?: string;
  notes?: string;
}
