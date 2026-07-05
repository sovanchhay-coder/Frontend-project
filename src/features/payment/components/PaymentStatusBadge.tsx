"use client";

import type { PaymentStatus } from "../types";

export interface PaymentStatusBadgeProps {
  status: PaymentStatus;
}

/** Placeholder — payment status badge built in the payment milestone. */
export function PaymentStatusBadge(_props: PaymentStatusBadgeProps) {
  return <span data-component="PaymentStatusBadge" />;
}
