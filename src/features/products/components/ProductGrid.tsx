"use client";

import type { Product } from "../types";

export interface ProductGridProps {
  products: Product[];
}

/** Placeholder — full grid built in the storefront milestone. */
export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div
      data-component="ProductGrid"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {products.map((product) => (
        <div key={product.id} className="rounded-xl border p-4">
          {product.name}
        </div>
      ))}
    </div>
  );
}
