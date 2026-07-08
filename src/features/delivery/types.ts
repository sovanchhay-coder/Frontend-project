import type { OrderStatus } from "@/constants/orderStatus";

export interface DeliveryCustomer {
  name: string;
  phone: string;
  address: string;
}

export interface Delivery {
  id: string;
  orderId: string;
  assignedTo: string;
  status: OrderStatus;
  customer: DeliveryCustomer;
  assignedAt: string;
  updatedAt: string;
  notes?: string;
}

export interface UpdateDeliveryStatusInput {
  deliveryId: string;
  status: OrderStatus;
}

export interface UpdateDeliveryNotesInput {
  deliveryId: string;
  notes: string;
}
