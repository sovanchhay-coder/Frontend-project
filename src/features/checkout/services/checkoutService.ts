import { apiClient } from "@/services/api/axiosInstance";
import { ENDPOINTS } from "@/services/api/endpoints";
import { registerMock } from "@/services/api/mockAdapter";
import { ORDER_STATUS } from "@/constants/orderStatus";
import type { Order } from "@/features/orders/types";
import ordersData from "@/mock/orders.json";
import type { CartItem, CartTotals } from "@/features/cart/types";
import type {
  PlaceOrderInput,
  PlaceOrderResult,
  ShippingOption,
} from "../types";

const orders = ordersData as unknown as Order[];

const shippingOptions: ShippingOption[] = [
  {
    id: "standard",
    label: "Standard Shipping",
    description: "Delivered in 5-7 business days",
    price: 5,
    etaDays: 7,
  },
  {
    id: "express",
    label: "Express Shipping",
    description: "Delivered in 2-3 business days",
    price: 15,
    etaDays: 3,
  },
  {
    id: "free",
    label: "Free Shipping",
    description: "Free on orders over $50, delivered in 5-7 business days",
    price: 0,
    etaDays: 7,
  },
];

registerMock("GET", ENDPOINTS.checkout.shippingOptions, () => ({
  data: shippingOptions,
}));

export interface ExtendedPlaceOrderInput extends PlaceOrderInput {
  items: CartItem[];
  totals: CartTotals;
  paymentId?: string;
}

registerMock("POST", ENDPOINTS.checkout.create, (ctx) => {
  const body = ctx.body as ExtendedPlaceOrderInput;
  const shipping = shippingOptions.find((o) => o.id === body.shippingOptionId);

  const order: Order = {
    id: `order-${Date.now()}`,
    userId: "user-shopper-1",
    status: ORDER_STATUS.placed,
    items: body.items.map((item) => ({
      productId: item.productId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      thumbnail: item.imageUrl,
    })),
    subtotal: body.totals.subtotal,
    discount: body.totals.discount,
    tax: body.totals.tax,
    shipping: shipping?.price ?? 0,
    grandTotal: body.totals.grandTotal,
    paymentMethod: body.paymentMethod,
    paymentStatus: body.paymentMethod === "cod" ? "pending" : "paid",
    couponCode: body.couponCode ?? null,
    shippingAddress: body.address,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  orders.unshift(order);

  const result: PlaceOrderResult = { orderId: order.id };
  return { data: result };
});

/** Checkout service — shipping options and order placement. */
export const checkoutService = {
  getShippingOptions: () =>
    apiClient.get<ShippingOption[]>(ENDPOINTS.checkout.shippingOptions),
  placeOrder: (input: ExtendedPlaceOrderInput) =>
    apiClient.post<PlaceOrderResult>(ENDPOINTS.checkout.create, input),
};
