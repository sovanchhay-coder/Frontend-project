"use client";

import type { Coupon } from "../types";

export interface CouponFormProps {
  initialValue?: Coupon;
  onSubmit: (value: Partial<Coupon>) => void;
}

/** Placeholder — admin coupon form built in the admin milestone. */
export function CouponForm(_props: CouponFormProps) {
  return <form data-component="CouponForm" />;
}
