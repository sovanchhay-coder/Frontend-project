"use client";

import type { CartTotals } from "../types";

export interface CartSummaryProps {
  totals: CartTotals;
}

/** Placeholder — cart totals summary built in the cart/checkout milestone. */
export function CartSummary(_props: CartSummaryProps) {
  return <div data-component="CartSummary" />;
}
