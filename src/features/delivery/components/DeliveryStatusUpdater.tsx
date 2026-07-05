"use client";

import type { OrderStatus } from "@/constants/orderStatus";

export interface DeliveryStatusUpdaterProps {
  deliveryId: string;
  currentStatus: OrderStatus;
}

/** Placeholder — delivery status updater built in the delivery milestone. */
export function DeliveryStatusUpdater(_props: DeliveryStatusUpdaterProps) {
  return <div data-component="DeliveryStatusUpdater" />;
}
