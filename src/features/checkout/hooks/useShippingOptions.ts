"use client";

import { useQuery } from "@tanstack/react-query";
import { checkoutService } from "../services/checkoutService";
import type { ShippingOption } from "../types";

export const checkoutKeys = {
  all: ["checkout"] as const,
  shippingOptions: () => [...checkoutKeys.all, "shipping-options"] as const,
};

/** Fetch available shipping options. */
export function useShippingOptions() {
  return useQuery<ShippingOption[]>({
    queryKey: checkoutKeys.shippingOptions(),
    queryFn: () => checkoutService.getShippingOptions(),
  });
}
