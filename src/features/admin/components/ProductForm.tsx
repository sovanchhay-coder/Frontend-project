"use client";

import type { Product } from "@/features/products/types";

export interface ProductFormProps {
  initialValue?: Product;
  onSubmit: (value: Partial<Product>) => void;
}

/** Placeholder — admin product form built in the admin milestone. */
export function ProductForm(_props: ProductFormProps) {
  return <form data-component="ProductForm" />;
}
