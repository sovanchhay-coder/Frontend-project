import { apiClient } from "@/services/api/axiosInstance";
import { ENDPOINTS } from "@/services/api/endpoints";
import type {
  BakongQrPayload,
  CreatePaymentInput,
  PaymentStatusResponse,
} from "../types";

/**
 * Payment service. The Bakong KHQR flow is a UI-accurate MOCK only — no real
 * NBC/Bakong merchant API is contacted.
 */
export const paymentService = {
  createPayment: (input: CreatePaymentInput) =>
    apiClient.post<{ paymentId: string }>(ENDPOINTS.payment.create, input),
  generateBakongQr: (input: CreatePaymentInput) =>
    apiClient.post<BakongQrPayload>(ENDPOINTS.payment.bakongQr, input),
  getStatus: (paymentId: string) =>
    apiClient.get<PaymentStatusResponse>(ENDPOINTS.payment.status(paymentId)),
};
