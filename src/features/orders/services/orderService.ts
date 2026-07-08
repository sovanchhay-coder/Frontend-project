import { apiClient } from "@/services/api/axiosInstance";
import { ENDPOINTS } from "@/services/api/endpoints";
import { registerMock } from "@/services/api/mockAdapter";
import type { PaginatedResponse } from "@/types/common";
import { ORDER_STATUS, isCancellable } from "@/constants/orderStatus";
import type { Order, OrderTracking } from "../types";
import ordersData from "@/mock/orders.json";

const orders = ordersData as unknown as Order[];

registerMock("GET", ENDPOINTS.orders.list, () => {
  const data: PaginatedResponse<Order> = {
    data: orders,
    page: 1,
    pageSize: orders.length,
    total: orders.length,
    totalPages: 1,
  };
  return { data };
});

registerMock("GET", ENDPOINTS.orders.detail(":id"), (ctx) => {
  const order = orders.find((o) => o.id === ctx.params.id);
  return order
    ? { data: { data: order } }
    : { status: 404, data: { message: "Order not found", status: 404 } };
});

registerMock("GET", ENDPOINTS.orders.tracking(":id"), (ctx) => {
  const order = orders.find((o) => o.id === ctx.params.id);
  if (!order) {
    return { status: 404, data: { message: "Order not found", status: 404 } };
  }
  const tracking: OrderTracking = {
    orderId: order.id,
    currentStatus: order.status,
    events: [
      {
        status: "order_placed",
        timestamp: order.createdAt,
        note: "Order placed successfully",
      },
      {
        status: ORDER_STATUS.packing,
        timestamp: order.updatedAt,
        note: "Order is being prepared",
      },
    ],
  };
  return { data: tracking };
});

registerMock("POST", ENDPOINTS.orders.cancel(":id"), (ctx) => {
  const order = orders.find((o) => o.id === ctx.params.id);
  if (!order) {
    return { status: 404, data: { message: "Order not found", status: 404 } };
  }
  if (!isCancellable(order.status)) {
    return {
      status: 409,
      data: {
        message: "This order can no longer be cancelled.",
        status: 409,
      },
    };
  }
  order.status = ORDER_STATUS.cancelled;
  order.updatedAt = new Date().toISOString();
  return { data: { data: order } };
});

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
