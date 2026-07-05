"use client";

import type { CartItem } from "../types";

export interface CartItemRowProps {
  item: CartItem;
  onQuantityChange: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

/** Placeholder — cart line item built in the cart/checkout milestone. */
export function CartItemRow(_props: CartItemRowProps) {
  return <div data-component="CartItemRow" />;
}
