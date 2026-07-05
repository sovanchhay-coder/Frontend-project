import { apiClient } from "@/services/api/axiosInstance";
import { ENDPOINTS } from "@/services/api/endpoints";
import type { CouponValidationResult } from "../types";

/**
 * Cart service. The cart itself is client state (Redux); this service exists
 * for server-side concerns like validating a coupon code against the backend.
 */
export const cartService = {
  validateCoupon: (code: string, subtotal: number) =>
    apiClient.post<CouponValidationResult>(ENDPOINTS.cart.get, {
      code,
      subtotal,
    }),
};
