import { apiClient } from "@/services/api/axiosInstance";
import { ENDPOINTS } from "@/services/api/endpoints";
import type { PaginatedResponse } from "@/types/common";
import type { Order, OrderTracking } from "../types";

/** Order service — history, detail, tracking, and cancellation. */
export const orderService = {
  getOrders: () =>
    apiClient.get<PaginatedResponse<Order>>(ENDPOINTS.orders.list),
  getOrder: (id: string) =>
    apiClient
      .get<{ data: Order }>(ENDPOINTS.orders.detail(id))
      .then((res) => res.data),
  getTracking: (id: string) =>
    apiClient.get<OrderTracking>(ENDPOINTS.orders.tracking(id)),
  cancelOrder: (id: string) =>
    apiClient.post<{ data: Order }>(ENDPOINTS.orders.cancel(id)),
};
