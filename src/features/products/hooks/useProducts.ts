"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { productService } from "../services/productService";
import type { ProductQueryParams } from "../types";

export const productKeys = {
  all: ["products"] as const,
  list: (params?: ProductQueryParams) =>
    [...productKeys.all, "list", params ?? {}] as const,
  detail: (id: string) => [...productKeys.all, "detail", id] as const,
  compare: (ids: string[]) => [...productKeys.all, "compare", ids] as const,
};

/** Paginated / filtered product list. Server state owned by TanStack Query. */
export function useProducts(params?: ProductQueryParams) {
  return useQuery({
    queryKey: productKeys.list(params),
    queryFn: () => productService.getProducts(params),
    placeholderData: keepPreviousData,
  });
}
