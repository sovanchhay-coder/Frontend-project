"use client";

import type { Product } from "../types";

export interface ComparisonTableProps {
  products: Product[];
}

/** Placeholder — comparison table (up to 4 products) built in a later milestone. */
export function ComparisonTable(_props: ComparisonTableProps) {
  return <div data-component="ComparisonTable" />;
}
