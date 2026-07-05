import type { PaymentMethod } from "@/features/checkout/types";

export type { PaymentMethod };

export type PaymentStatus = "pending" | "success" | "failed" | "expired";

export interface BakongQrPayload {
  paymentId: string;
  /** Data-URL or placeholder image path for the (mock) KHQR code. */
  qrImage: string;
  /** Raw KHQR string encoded in the QR (mock, not a real NBC payload). */
  qrString: string;
  amount: number;
  currency: string;
  /** ISO timestamp when the QR expires. */
  expiresAt: string;
  status: PaymentStatus;
}

export interface CreatePaymentInput {
  orderId: string;
  method: PaymentMethod;
  amount: number;
}

export interface PaymentStatusResponse {
  paymentId: string;
  status: PaymentStatus;
}
