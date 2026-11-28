import type { QuoteResult } from "../../quotes/types/Quote";

export type AppointmentStatus = "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";

export type AdminAppointment = {
  code: string;
  status: AppointmentStatus;
  slotStart: string;
  slotEnd: string;
  customer: { name: string; phone: string };
  quote: QuoteResult;
  estimatedTotal: number;
  finalTotal: number | null;
  depositAmount: number | null;
  balance: number | null;
  receiptUrl: string;
  referencePhotoUrl: string;
};

export type ConfirmInput = {
  finalTotal: number;
  depositAmount: number;
};