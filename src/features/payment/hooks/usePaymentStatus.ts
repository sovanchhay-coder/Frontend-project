"use client";

import { useQuery } from "@tanstack/react-query";
import { paymentService } from "../services/paymentService";

/**
 * Poll the (mock) payment status. Polling stops once a terminal status is
 * reached. Server state owned by TanStack Query.
 */
export function usePaymentStatus(paymentId: string | undefined) {
  return useQuery({
    queryKey: ["payment", "status", paymentId],
    queryFn: () => paymentService.getStatus(paymentId as string),
    enabled: Boolean(paymentId),
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      return status === "pending" ? 3000 : false;
    },
  });
}
