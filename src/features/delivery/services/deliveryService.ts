import { apiClient } from "@/services/api/axiosInstance";
import { ENDPOINTS } from "@/services/api/endpoints";
import type { Delivery, UpdateDeliveryStatusInput } from "../types";

/** Delivery service — assigned deliveries and status updates for staff. */
export const deliveryService = {
  getAssigned: () => apiClient.get<Delivery[]>(ENDPOINTS.delivery.assigned),
  getDelivery: (id: string) =>
    apiClient
      .get<{ data: Delivery }>(ENDPOINTS.delivery.detail(id))
      .then((res) => res.data),
  updateStatus: (input: UpdateDeliveryStatusInput) =>
    apiClient.patch<{ data: Delivery }>(
      ENDPOINTS.delivery.updateStatus(input.deliveryId),
      { status: input.status },
    ),
};
