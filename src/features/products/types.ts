import type { PaginationParams, SortDirection } from "@/types/common";

/** Top-level product categories sold by SVC Store. */
export type ProductCategorySlug =
  | "desktops"
  | "laptops"
  | "computer-accessories"
  | "gaming-accessories"
  | "pc-components"
  | "electronics";

export interface Category {
  id: string;
  name: string;
  slug: ProductCategorySlug;
  description?: string;
  imageUrl?: string;
  productCount?: number;
}

/** Technical specification fields used by detail view and comparison table. */
export interface ProductSpecs {
  cpu?: string;
  gpu?: string;
  ram?: string;
  storage?: string;
  ssd?: string;
  hdd?: string;
  display?: string;
  screenSize?: number;
  os?: string;
  ports?: string[];
  weight?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string;
  category: ProductCategorySlug;
  description: string;
  price: number;
  originalPrice?: number;
  currency: string;
  images: string[];
  thumbnail: string;
  stock: number;
  warrantyMonths: number;
  rating: number;
  reviewCount: number;
  soldCount: number;
  specs: ProductSpecs;
  tags: string[];
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
  createdAt: string;
  updatedAt: string;
}

export type ProductSortOption =
  "newest" | "price_asc" | "price_desc" | "best_selling" | "highest_rating";

export interface ProductFilters {
  search?: string;
  category?: ProductCategorySlug;
  brands?: string[];
  minPrice?: number;
  maxPrice?: number;
  cpu?: string[];
  gpu?: string[];
  ram?: string[];
  storage?: string[];
  ssd?: boolean;
  hdd?: boolean;
  screenSize?: number[];
  inStockOnly?: boolean;
  sort?: ProductSortOption;
}

export interface ProductQueryParams extends PaginationParams, ProductFilters {
  direction?: SortDirection;
}

/** Payloads for admin product mutations. */
export type CreateProductInput = Omit<
  Product,
  | "id"
  | "rating"
  | "reviewCount"
  | "soldCount"
  | "createdAt"
  | "updatedAt"
  | "slug"
>;

export type UpdateProductInput = Partial<CreateProductInput> & { id: string };
