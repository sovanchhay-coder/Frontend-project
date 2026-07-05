"use client";

import type { Product } from "@/features/products/types";

export interface ProductCardProps {
  product: Product;
}

/** Placeholder — product card built in the components/cards milestone. */
export function ProductCard(_props: ProductCardProps) {
  return <article data-component="ProductCard" />;
}
