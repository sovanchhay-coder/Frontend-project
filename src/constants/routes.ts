/**
 * Central route path registry. UI code must reference these constants rather
 * than hardcoding strings so route changes stay in one place.
 */
export const ROUTES = {
  // Storefront (user)
  home: "/",
  products: "/products",
  productDetail: (id: string) => `/products/${id}`,
  cart: "/cart",
  checkout: "/checkout",
  checkoutAddress: "/checkout/address",
  checkoutShipping: "/checkout/shipping",
  checkoutPayment: "/checkout/payment",
  checkoutConfirmation: "/checkout/confirmation",
  orders: "/orders",
  orderDetail: (id: string) => `/orders/${id}`,
  profile: "/profile",

  // Auth
  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",

  // Admin (prefixed with /admin so route groups don't collide with storefront)
  adminDashboard: "/admin/dashboard",
  adminProducts: "/admin/products",
  adminCategories: "/admin/categories",
  adminCustomers: "/admin/customers",
  adminOrders: "/admin/orders",
  adminPayments: "/admin/payments",
  adminDelivery: "/admin/delivery",
  adminCoupons: "/admin/coupons",
  adminBanners: "/admin/banners",
  adminLogs: "/admin/logs",

  // Delivery portal (prefixed with /delivery)
  deliveryDashboard: "/delivery/dashboard",
  deliveryDetail: (id: string) => `/delivery/deliveries/${id}`,

  // Error / status
  forbidden: "/403",
  unauthorized: "/401",
} as const;

export type AppRoute = typeof ROUTES;
