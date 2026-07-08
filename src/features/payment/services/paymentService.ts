import { apiClient } from "@/services/api/axiosInstance";
import { ENDPOINTS } from "@/services/api/endpoints";
import { registerMock } from "@/services/api/mockAdapter";
import type {
  BakongQrPayload,
  CreatePaymentInput,
  PaymentStatusResponse,
} from "../types";

const payments = new Map<string, { status: BakongQrPayload["status"]; amount: number }>();

function createPaymentId(): string {
  return `payment-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

registerMock("POST", ENDPOINTS.payment.create, (ctx) => {
  const body = ctx.body as CreatePaymentInput;
  const paymentId = createPaymentId();
  payments.set(paymentId, { status: "pending", amount: body.amount });
  return { data: { paymentId } };
});

registerMock("POST", ENDPOINTS.payment.bakongQr, (ctx) => {
  const body = ctx.body as CreatePaymentInput;
  const paymentId = createPaymentId();
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();
  payments.set(paymentId, { status: "pending", amount: body.amount });

  const payload: BakongQrPayload = {
    paymentId,
    qrImage:
      "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMjAwIDIwMCI+PHJlY3Qgd2lkdGg9IjIwMCIgaGVpZ2h0PSIyMDAiIGZpbGw9IndoaXRlIi8+PHJlY3QgeD0iMjAiIHk9IjIwIiB3aWR0aD0iMTYwIiBoZWlnaHQ9IjE2MCIgZmlsbD0iYmxhY2siLz48L3N2Zz4=",
    qrString: `BakongKHQR):${paymentId}:${body.amount}:USD`,
    amount: body.amount,
    currency: "USD",
    expiresAt,
    status: "pending",
  };
  return { data: payload };
});

registerMock("GET", ENDPOINTS.payment.status(":id"), (ctx) => {
  const payment = payments.get(ctx.params.id);
  if (!payment) {
    return {
      status: 404,
      data: { message: "Payment not found", status: 404 },
    };
  }
  // Simulate a successful payment after the first status check.
  if (payment.status === "pending") {
    payment.status = "success";
  }
  const response: PaymentStatusResponse = {
    paymentId: ctx.params.id,
    status: payment.status,
  };
  return { data: response };
});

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
