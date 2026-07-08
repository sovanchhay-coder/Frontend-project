import { apiClient } from "@/services/api/axiosInstance";
import { ENDPOINTS } from "@/services/api/endpoints";
import { registerMock } from "@/services/api/mockAdapter";
import type { Delivery, UpdateDeliveryStatusInput, UpdateDeliveryNotesInput } from "../types";
import deliveriesData from "@/mock/deliveries.json";

const deliveries = deliveriesData as unknown as Delivery[];

registerMock("GET", ENDPOINTS.delivery.assigned, () => ({ data: deliveries }));

registerMock("GET", ENDPOINTS.delivery.detail(":id"), (ctx) => {
  const delivery = deliveries.find((d) => d.id === ctx.params.id);
  return delivery
    ? { data: { data: delivery } }
    : { status: 404, data: { message: "Delivery not found", status: 404 } };
});

registerMock("PATCH", ENDPOINTS.delivery.updateStatus(":id"), (ctx) => {
  const delivery = deliveries.find((d) => d.id === ctx.params.id);
  if (!delivery) {
    return { status: 404, data: { message: "Delivery not found", status: 404 } };
  }
  const body = ctx.body as { status?: string } | undefined;
  if (body?.status) {
    delivery.status = body.status as Delivery["status"];
    delivery.updatedAt = new Date().toISOString();
  }
  return { data: { data: delivery } };
});

registerMock("PATCH", ENDPOINTS.delivery.detail(":id") + "/notes", (ctx) => {
  const delivery = deliveries.find((d) => d.id === ctx.params.id);
  if (!delivery) {
    return { status: 404, data: { message: "Delivery not found", status: 404 } };
  }
  const body = ctx.body as { notes?: string } | undefined;
  if (body && typeof body.notes === "string") {
    delivery.notes = body.notes;
    delivery.updatedAt = new Date().toISOString();
  }
  return { data: { data: delivery } };
});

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
  updateNotes: (input: UpdateDeliveryNotesInput) =>
    apiClient.patch<{ data: Delivery }>(
      `${ENDPOINTS.delivery.detail(input.deliveryId)}/notes`,
      { notes: input.notes },
    ),
};
