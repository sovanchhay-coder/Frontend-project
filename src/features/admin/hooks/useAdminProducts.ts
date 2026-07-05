"use client";

import { useQuery } from "@tanstack/react-query";
import { adminService } from "../services/adminService";
import { adminKeys } from "./useAdminStats";

/** Admin product management list. */
export function useAdminProducts() {
  return useQuery({
    queryKey: adminKeys.products(),
    queryFn: () => adminService.getProducts(),
  });
}
