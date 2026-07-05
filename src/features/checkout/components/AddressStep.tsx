"use client";

import type { ShippingAddress } from "../types";

export interface AddressStepProps {
  value?: ShippingAddress;
  onSubmit: (address: ShippingAddress) => void;
}

/** Placeholder — address step built in the checkout milestone. */
export function AddressStep(_props: AddressStepProps) {
  return <div data-component="AddressStep" />;
}
