"use client";

import type { Order } from "@/features/orders/types";

export interface OrderCardProps {
  order: Order;
}

/** Placeholder — order card built in the components/cards milestone. */
export function OrderCard(_props: OrderCardProps) {
  return <article data-component="OrderCard" />;
}
