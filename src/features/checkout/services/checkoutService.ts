import { apiClient } from "@/services/api/axiosInstance";
import { ENDPOINTS } from "@/services/api/endpoints";
import type {
  PlaceOrderInput,
  PlaceOrderResult,
  ShippingOption,
} from "../types";

/** Checkout service — shipping options and order placement. */
export const checkoutService = {
  getShippingOptions: () =>
    apiClient.get<ShippingOption[]>(ENDPOINTS.checkout.shippingOptions),
  placeOrder: (input: PlaceOrderInput) =>
    apiClient.post<PlaceOrderResult>(ENDPOINTS.checkout.create, input),
};
