"use client";

import { useCallback, useState } from "react";
import type { CheckoutState, CheckoutStep, ShippingAddress } from "../types";

const STEP_ORDER: CheckoutStep[] = [
  "address",
  "shipping",
  "payment",
  "review",
  "confirmation",
];

/**
 * Multi-step checkout wizard state (client/UI state). Kept in local state — it
 * is ephemeral and does not need to survive a reload.
 */
export function useCheckoutFlow(initial?: Partial<CheckoutState>) {
  const [state, setState] = useState<CheckoutState>({
    step: "address",
    ...initial,
  });

  const goTo = useCallback((step: CheckoutStep) => {
    setState((prev) => ({ ...prev, step }));
  }, []);

  const next = useCallback(() => {
    setState((prev) => {
      const index = STEP_ORDER.indexOf(prev.step);
      const step = STEP_ORDER[Math.min(index + 1, STEP_ORDER.length - 1)];
      return { ...prev, step };
    });
  }, []);

  const back = useCallback(() => {
    setState((prev) => {
      const index = STEP_ORDER.indexOf(prev.step);
      const step = STEP_ORDER[Math.max(index - 1, 0)];
      return { ...prev, step };
    });
  }, []);

  const setAddress = useCallback((address: ShippingAddress) => {
    setState((prev) => ({ ...prev, address }));
  }, []);

  return { state, steps: STEP_ORDER, goTo, next, back, setAddress, setState };
}
