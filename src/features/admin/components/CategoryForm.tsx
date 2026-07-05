"use client";

import type { Category } from "@/features/products/types";

export interface CategoryFormProps {
  initialValue?: Category;
  onSubmit: (value: Partial<Category>) => void;
}

/** Placeholder — admin category form built in the admin milestone. */
export function CategoryForm(_props: CategoryFormProps) {
  return <form data-component="CategoryForm" />;
}
