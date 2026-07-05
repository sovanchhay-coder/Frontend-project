import type { OrderStatus } from "@/constants/orderStatus";
import type { PaymentMethod } from "@/features/checkout/types";
import type { ShippingAddress } from "@/features/checkout/types";

export type { OrderStatus };

export type PaymentState = "pending" | "paid" | "failed" | "refunded";

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  thumbnail?: string;
}

export interface OrderTrackingEvent {
  status: OrderStatus;
  timestamp: string;
  note?: string;
}

export interface Order {
  id: string;
  userId: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  tax: number;
  shipping: number;
  grandTotal: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentState;
  couponCode: string | null;
  shippingAddress: ShippingAddress;
  createdAt: string;
  updatedAt: string;
}

export interface OrderTracking {
  orderId: string;
  currentStatus: OrderStatus;
  events: OrderTrackingEvent[];
}
