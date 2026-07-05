"use client";

export interface ShippingStepProps {
  selectedId?: string;
  onSelect: (id: string) => void;
}

/** Placeholder — shipping step built in the checkout milestone. */
export function ShippingStep(_props: ShippingStepProps) {
  return <div data-component="ShippingStep" />;
}
