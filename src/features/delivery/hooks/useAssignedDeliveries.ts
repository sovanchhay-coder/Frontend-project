"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseQueryOptions,
  type UseQueryResult,
} from "@tanstack/react-query";
import { toast } from "@/lib/toast";
import { deliveryService } from "../services/deliveryService";
import type {
  Delivery,
  UpdateDeliveryStatusInput,
  UpdateDeliveryNotesInput,
} from "../types";

export const deliveryKeys = {
  all: ["deliveries"] as const,
  assigned: () => [...deliveryKeys.all, "assigned"] as const,
  detail: (id: string) => [...deliveryKeys.all, "detail", id] as const,
};

const REALTIME_OPTIONS = {
  refetchInterval: 8000,
  refetchIntervalInBackground: false,
} as const;

/** Deliveries assigned to the signed-in delivery staff member. */
export function useAssignedDeliveries() {
  return useQuery({
    queryKey: deliveryKeys.assigned(),
    queryFn: () => deliveryService.getAssigned(),
    ...REALTIME_OPTIONS,
  });
}

/** Single delivery detail with optional query overrides. */
export function useDelivery(
  id: string,
  options?: Partial<UseQueryOptions<Delivery, Error, Delivery, readonly string[]>>,
): UseQueryResult<Delivery, Error> {
  return useQuery({
    queryKey: deliveryKeys.detail(id),
    queryFn: () => deliveryService.getDelivery(id),
    enabled: Boolean(id),
    ...REALTIME_OPTIONS,
    ...options,
  });
}

/**
 * Update a delivery's status. Optimistically updates the local cache and
 * invalidates delivery and order queries so customer tracking reflects the change.
 */
export function useUpdateDeliveryStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: UpdateDeliveryStatusInput) =>
      deliveryService.updateStatus(input),
    onMutate: async (input) => {
      await queryClient.cancelQueries({ queryKey: deliveryKeys.detail(input.deliveryId) });
      await queryClient.cancelQueries({ queryKey: deliveryKeys.assigned() });
      const previousDetail = queryClient.getQueryData<Delivery>(
        deliveryKeys.detail(input.deliveryId),
      );
      const previousList = queryClient.getQueryData<Delivery[]>(deliveryKeys.assigned());
      const now = new Date().toISOString();

      queryClient.setQueryData<Delivery>(deliveryKeys.detail(input.deliveryId), (old) =>
        old ? { ...old, status: input.status, updatedAt: now } : undefined,
      );
      queryClient.setQueryData<Delivery[]>(deliveryKeys.assigned(), (old) =>
        old?.map((d) =>
          d.id === input.deliveryId ? { ...d, status: input.status, updatedAt: now } : d,
        ),
      );
      return { previousDetail, previousList };
    },
    onError: (error: Error, _input, context) => {
      if (context?.previousDetail) {
        queryClient.setQueryData(
          deliveryKeys.detail(context.previousDetail.id),
          context.previousDetail,
        );
      }
      if (context?.previousList) {
        queryClient.setQueryData(deliveryKeys.assigned(), context.previousList);
      }
      toast.error(error.message ?? "Failed to update status");
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: deliveryKeys.all });
      void queryClient.invalidateQueries({ queryKey: ["orders"] });
      toast.success("Status updated");
    },
  });
}

/** Update delivery notes. */
export function useUpdateDeliveryNotes() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: UpdateDeliveryNotesInput) => deliveryService.updateNotes(input),
    onSuccess: (_data, input) => {
      void queryClient.invalidateQueries({ queryKey: deliveryKeys.detail(input.deliveryId) });
      void queryClient.invalidateQueries({ queryKey: deliveryKeys.assigned() });
      toast.success("Notes saved");
    },
    onError: (error: Error) => toast.error(error.message ?? "Failed to save notes"),
  });
}
