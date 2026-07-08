"use client";

import { useMemo } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  addItem,
  applyCoupon,
  clearCart,
  removeItem,
  updateQuantity,
  type CartItem,
} from "@/redux/slices/cartSlice";
import type { CartTotals } from "../types";

const TAX_RATE = 0.1;
const FREE_SHIPPING_THRESHOLD = 1000;
const FLAT_SHIPPING = 15;

/**
 * Cart controller hook. Reads client cart state from Redux and derives totals.
 * Product data is never duplicated here beyond the lightweight cart snapshot.
 */
export function useCart() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);
  const couponCode = useAppSelector((state) => state.cart.couponCode);
  const discount = useAppSelector((state) => state.cart.discount);

  const totals = useMemo<CartTotals>(() => {
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const taxable = Math.max(0, subtotal - discount);
    const tax = Number((taxable * TAX_RATE).toFixed(2));
    const shipping =
      subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
    const grandTotal = Number((taxable + tax + shipping).toFixed(2));
    return { subtotal, discount, tax, shipping, grandTotal };
  }, [items, discount]);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    items,
    couponCode,
    totals,
    itemCount,
    add: (item: Omit<CartItem, "quantity"> & { quantity?: number }) =>
      dispatch(addItem(item)),
    remove: (productId: string) => dispatch(removeItem(productId)),
    setQuantity: (productId: string, quantity: number) =>
      dispatch(updateQuantity({ productId, quantity })),
    setCoupon: (code: string | null, couponDiscount = 0) =>
      dispatch(applyCoupon({ code, discount: couponDiscount })),
    clear: () => dispatch(clearCart()),
  };
}
