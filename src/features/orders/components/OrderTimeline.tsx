"use client";

import type { OrderTrackingEvent } from "../types";

export interface OrderTimelineProps {
  events: OrderTrackingEvent[];
}

/** Placeholder — order tracking timeline built in the orders milestone. */
export function OrderTimeline(_props: OrderTimelineProps) {
  return <ol data-component="OrderTimeline" />;
}
