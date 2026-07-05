import type { CartItem } from "@/redux/slices/cartSlice";

export type { CartItem };

/** Computed monetary breakdown shown in the cart and checkout summary. */
export interface CartTotals {
  subtotal: number;
  discount: number;
  tax: number;
  shipping: number;
  grandTotal: number;
}

export interface CouponValidationResult {
  valid: boolean;
  code: string;
  discount: number;
  message?: string;
}
