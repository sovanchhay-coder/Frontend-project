export interface ShippingAddress {
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  country: string;
  postalCode?: string;
}

export interface ShippingOption {
  id: string;
  label: string;
  description: string;
  price: number;
  etaDays: number;
}

export type PaymentMethod = "bakong_khqr" | "cod" | "credit_card";

export type CheckoutStep =
  "address" | "shipping" | "payment" | "review" | "confirmation";

export interface CheckoutState {
  step: CheckoutStep;
  address?: ShippingAddress;
  shippingOptionId?: string;
  paymentMethod?: PaymentMethod;
}

export interface PlaceOrderInput {
  address: ShippingAddress;
  shippingOptionId: string;
  paymentMethod: PaymentMethod;
  couponCode?: string | null;
}

export interface PlaceOrderResult {
  orderId: string;
}
