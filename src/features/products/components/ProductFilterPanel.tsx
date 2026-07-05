"use client";

import type { ProductFilters } from "../types";

export interface ProductFilterPanelProps {
  filters: ProductFilters;
  onChange: (filters: ProductFilters) => void;
}

/** Placeholder — advanced filter panel built in the storefront milestone. */
export function ProductFilterPanel(_props: ProductFilterPanelProps) {
  return <aside data-component="ProductFilterPanel" />;
}
