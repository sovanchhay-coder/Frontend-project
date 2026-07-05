"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deliveryService } from "../services/deliveryService";
import type { UpdateDeliveryStatusInput } from "../types";

export const deliveryKeys = {
  all: ["deliveries"] as const,
  assigned: () => [...deliveryKeys.all, "assigned"] as const,
  detail: (id: string) => [...deliveryKeys.all, "detail", id] as const,
};

/** Deliveries assigned to the signed-in delivery staff member. */
export function useAssignedDeliveries() {
  return useQuery({
    queryKey: deliveryKeys.assigned(),
    queryFn: () => deliveryService.getAssigned(),
  });
}

/**
 * Update a delivery's status. Invalidates delivery and order queries so the
 * customer's tracking view reflects the change on next refetch.
 */
export function useUpdateDeliveryStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: UpdateDeliveryStatusInput) =>
      deliveryService.updateStatus(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: deliveryKeys.all });
      void queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}
