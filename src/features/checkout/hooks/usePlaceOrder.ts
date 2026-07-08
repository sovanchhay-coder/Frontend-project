"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "@/lib/toast";
import { checkoutService, type ExtendedPlaceOrderInput } from "../services/checkoutService";

/** Place order mutation. */
export function usePlaceOrder() {
  return useMutation({
    mutationFn: (input: ExtendedPlaceOrderInput) =>
      checkoutService.placeOrder(input),
    onError: (error: Error) => {
      toast.error(error.message ?? "Failed to place order. Please try again.");
    },
  });
}
