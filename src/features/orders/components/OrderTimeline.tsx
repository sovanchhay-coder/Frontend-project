"use client";

import { StatusStepper } from "@/components/shared/StatusStepper";
import { formatDateTime } from "@/utils/formatDate";
import type { OrderTrackingEvent } from "../types";

export interface OrderTimelineProps {
  events: OrderTrackingEvent[];
}

/** Order tracking timeline built on the shared StatusStepper. */
export function OrderTimeline({ events }: OrderTimelineProps) {
  if (events.length === 0) return null;

  const latestStatus = events[events.length - 1]?.status;
  const timestamps = Object.fromEntries(
    events.map((event) => [event.status, formatDateTime(event.timestamp)]),
  );

  return <StatusStepper status={latestStatus} timestamps={timestamps} />;
}
