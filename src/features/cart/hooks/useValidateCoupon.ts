"use client";

import { useMutation } from "@tanstack/react-query";
import { cartService } from "../services/cartService";

/**
 * Validate a coupon code against the backend. The mutation takes the code and
 * current cart subtotal so the server can enforce minimum-spend rules.
 */
export function useValidateCoupon() {
  return useMutation({
    mutationFn: ({ code, subtotal }: { code: string; subtotal: number }) =>
      cartService.validateCoupon(code, subtotal),
  });
}
