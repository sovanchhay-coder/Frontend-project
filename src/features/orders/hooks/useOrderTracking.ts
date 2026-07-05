"use client";

import { useQuery } from "@tanstack/react-query";
import { orderService } from "../services/orderService";
import { orderKeys } from "./useOrders";

/**
 * Live order tracking. Polls periodically so a customer sees delivery status
 * updates without manually reloading. Server state owned by TanStack Query.
 */
export function useOrderTracking(id: string) {
  return useQuery({
    queryKey: orderKeys.tracking(id),
    queryFn: () => orderService.getTracking(id),
    enabled: Boolean(id),
    refetchInterval: 15000,
  });
}
