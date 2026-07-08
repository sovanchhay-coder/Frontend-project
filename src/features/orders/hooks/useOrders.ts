"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseQueryOptions,
  type UseQueryResult,
} from "@tanstack/react-query";
import { toast } from "@/lib/toast";
import { orderService } from "../services/orderService";
import type { Order } from "../types";

export const orderKeys = {
  all: ["orders"] as const,
  list: () => [...orderKeys.all, "list"] as const,
  detail: (id: string) => [...orderKeys.all, "detail", id] as const,
  tracking: (id: string) => [...orderKeys.all, "tracking", id] as const,
};

/** Order history list. */
export function useOrders() {
  return useQuery({
    queryKey: orderKeys.list(),
    queryFn: () => orderService.getOrders(),
  });
}

/** Single order detail. */
export function useOrder(
  id: string,
  options?: Omit<UseQueryOptions<Order, Error>, "queryKey" | "queryFn">,
): UseQueryResult<Order, Error> {
  return useQuery({
    queryKey: orderKeys.detail(id),
    queryFn: () => orderService.getOrder(id),
    enabled: Boolean(id),
    ...options,
  });
}

/** Cancel an order and refresh affected queries. */
export function useCancelOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => orderService.cancelOrder(id),
    onSuccess: (_data, id) => {
      void queryClient.invalidateQueries({ queryKey: orderKeys.detail(id) });
      void queryClient.invalidateQueries({ queryKey: orderKeys.list() });
      toast.success("Order cancelled");
    },
    onError: (error: Error) => {
      toast.error(error.message ?? "Failed to cancel order");
    },
  });
}
