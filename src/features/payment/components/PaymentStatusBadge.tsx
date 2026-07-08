"use client";

import { Badge, type BadgeProps } from "@/components/ui/badge";
import type { PaymentStatus } from "../types";

export interface PaymentStatusBadgeProps extends Omit<BadgeProps, "variant"> {
  status: PaymentStatus;
}

const statusVariant: Record<PaymentStatus, BadgeProps["variant"]> = {
  pending: "warning",
  success: "success",
  failed: "destructive",
  expired: "secondary",
};

const statusLabel: Record<PaymentStatus, string> = {
  pending: "Pending",
  success: "Paid",
  failed: "Failed",
  expired: "Expired",
};

/** Payment status badge with standard color mapping. */
export function PaymentStatusBadge({
  status,
  className,
  ...props
}: PaymentStatusBadgeProps) {
  return (
    <Badge variant={statusVariant[status]} className={className} {...props}>
      {statusLabel[status]}
    </Badge>
  );
}
