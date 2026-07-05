import { apiClient } from "@/services/api/axiosInstance";
import { ENDPOINTS } from "@/services/api/endpoints";
import type { PaginatedResponse } from "@/types/common";
import type { Product } from "@/features/products/types";
import type {
  ActivityLog,
  AdminStats,
  Banner,
  Coupon,
  CreateCouponInput,
  Customer,
} from "../types";

/** Admin service — analytics and management CRUD across the admin portal. */
export const adminService = {
  getStats: () => apiClient.get<AdminStats>(ENDPOINTS.admin.stats),
  getProducts: () =>
    apiClient.get<PaginatedResponse<Product>>(ENDPOINTS.admin.products),
  getCustomers: () =>
    apiClient.get<PaginatedResponse<Customer>>(ENDPOINTS.admin.customers),
  setCustomerBlocked: (id: string, blocked: boolean) =>
    apiClient.patch<{ data: Customer }>(ENDPOINTS.admin.customer(id), {
      blocked,
    }),
  getCoupons: () => apiClient.get<Coupon[]>(ENDPOINTS.admin.coupons),
  createCoupon: (input: CreateCouponInput) =>
    apiClient.post<{ data: Coupon }>(ENDPOINTS.admin.coupons, input),
  getBanners: () => apiClient.get<Banner[]>(ENDPOINTS.admin.banners),
  getLogs: () =>
    apiClient.get<PaginatedResponse<ActivityLog>>(ENDPOINTS.admin.logs),
};
