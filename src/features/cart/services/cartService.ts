import { apiClient } from "@/services/api/axiosInstance";
import { ENDPOINTS } from "@/services/api/endpoints";
import { registerMock } from "@/services/api/mockAdapter";
import couponsData from "@/mock/coupons.json";
import type { Coupon } from "@/features/admin/types";
import type { CouponValidationResult } from "../types";

const coupons = couponsData as unknown as Coupon[];

registerMock("POST", ENDPOINTS.cart.get, (ctx) => {
  const body = ctx.body as { code?: string; subtotal?: number } | undefined;
  const code = body?.code ?? "";
  const subtotal = body?.subtotal ?? 0;

  const coupon = coupons.find(
    (c) => c.code.toLowerCase() === code.toLowerCase(),
  );

  if (!coupon) {
    const result: CouponValidationResult = {
      valid: false,
      code,
      discount: 0,
      message: "Coupon code not found.",
    };
    return { data: result };
  }

  if (!coupon.active || new Date(coupon.expiryDate) < new Date()) {
    const result: CouponValidationResult = {
      valid: false,
      code,
      discount: 0,
      message: "This coupon has expired or is no longer active.",
    };
    return { data: result };
  }

  if (coupon.minSpend && subtotal < coupon.minSpend) {
    const result: CouponValidationResult = {
      valid: false,
      code,
      discount: 0,
      message: `Minimum spend of $${coupon.minSpend} required.`,
    };
    return { data: result };
  }

  const discount =
    coupon.discountType === "percentage"
      ? Math.round(subtotal * (coupon.discountValue / 100) * 100) / 100
      : coupon.discountValue;

  const result: CouponValidationResult = {
    valid: true,
    code,
    discount,
    message: `Coupon applied. You saved ${
      coupon.discountType === "percentage"
        ? `${coupon.discountValue}%`
        : `$${coupon.discountValue}`
    }.`,
  };
  return { data: result };
});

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
