/**
 * All backend URL path constants live here. Services reference these instead
 * of inlining strings so the mock adapter and a future real backend agree on
 * a single contract.
 */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "/api";

export const ENDPOINTS = {
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    logout: "/auth/logout",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
    me: "/auth/me",
    otpGenerate: "/auth/otp/generate",
    otpVerify: "/auth/otp/verify",
    updateProfile: "/auth/profile",
    changeEmail: "/auth/email",
    changePassword: "/auth/password",
  },
  products: {
    list: "/products",
    detail: (id: string) => `/products/${id}`,
    search: "/products/search",
    filter: "/products/filter",
    compare: "/products/compare",
  },
  categories: {
    list: "/categories",
    detail: (id: string) => `/categories/${id}`,
  },
  cart: {
    get: "/cart",
    items: "/cart/items",
    item: (id: string) => `/cart/items/${id}`,
  },
  checkout: {
    create: "/checkout",
    shippingOptions: "/checkout/shipping-options",
  },
  payment: {
    create: "/payments",
    status: (id: string) => `/payments/${id}/status`,
    bakongQr: "/payments/bakong/qr",
  },
  orders: {
    list: "/orders",
    detail: (id: string) => `/orders/${id}`,
    cancel: (id: string) => `/orders/${id}/cancel`,
    tracking: (id: string) => `/orders/${id}/tracking`,
  },
  reviews: {
    list: (productId: string) => `/products/${productId}/reviews`,
    create: (productId: string) => `/products/${productId}/reviews`,
    detail: (id: string) => `/reviews/${id}`,
  },
  delivery: {
    assigned: "/delivery/assigned",
    detail: (id: string) => `/delivery/${id}`,
    updateStatus: (id: string) => `/delivery/${id}/status`,
  },
  banners: {
    list: "/banners",
  },
  admin: {
    stats: "/admin/stats",
    products: "/admin/products",
    product: (id: string) => `/admin/products/${id}`,
    categories: "/admin/categories",
    customers: "/admin/customers",
    customer: (id: string) => `/admin/customers/${id}`,
    orders: "/admin/orders",
    payments: "/admin/payments",
    delivery: "/admin/delivery",
    coupons: "/admin/coupons",
    coupon: (id: string) => `/admin/coupons/${id}`,
    banners: "/admin/banners",
    logs: "/admin/logs",
  },
} as const;
