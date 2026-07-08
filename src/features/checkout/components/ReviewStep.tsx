"use client";

import Link from "next/link";
import { Loader2, MapPin, Truck, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/features/cart/hooks/useCart";
import { useShippingOptions } from "../hooks/useShippingOptions";
import { formatCurrency } from "@/utils/formatCurrency";
import { ROUTES } from "@/constants/routes";
import type { ShippingAddress, PaymentMethod } from "../types";

export interface ReviewStepProps {
  address: ShippingAddress;
  shippingOptionId: string;
  paymentMethod: PaymentMethod;
  onPlaceOrder: () => void;
  isPlacing?: boolean;
}

const paymentLabels: Record<PaymentMethod, string> = {
  bakong_khqr: "Bakong KHQR",
  credit_card: "Credit / Debit card",
  cod: "Cash on delivery",
};

/** Final order review before placement. */
export function ReviewStep({
  address,
  shippingOptionId,
  paymentMethod,
  onPlaceOrder,
  isPlacing,
}: ReviewStepProps) {
  const cart = useCart();
  const { data: options } = useShippingOptions();
  const shipping = options?.find((o) => o.id === shippingOptionId);
  const shippingCost = shipping?.price ?? 0;
  const correctedGrandTotal = Number(
    (
      cart.totals.subtotal -
      cart.totals.discount +
      cart.totals.tax +
      shippingCost
    ).toFixed(2),
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
      <div className="space-y-4">
        <Card>
          <CardHeader className="flex flex-row items-center gap-2">
            <MapPin className="text-primary size-5" />
            <CardTitle className="text-base">Shipping address</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm">
            <p className="font-semibold">{address.fullName}</p>
            <p>{address.phone}</p>
            <p>{address.line1}</p>
            {address.line2 && <p>{address.line2}</p>}
            <p>
              {address.city}, {address.country}
            </p>
            {address.postalCode && <p>{address.postalCode}</p>}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center gap-2">
            <Truck className="text-primary size-5" />
            <CardTitle className="text-base">Shipping method</CardTitle>
          </CardHeader>
          <CardContent className="text-sm">
            <p className="font-semibold">{shipping?.label ?? "Standard"}</p>
            <p className="text-muted-foreground">
              {shipping?.description ?? "Delivered in 5-7 business days"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center gap-2">
            <CreditCard className="text-primary size-5" />
            <CardTitle className="text-base">Payment method</CardTitle>
          </CardHeader>
          <CardContent className="text-sm">
            <p className="font-semibold">{paymentLabels[paymentMethod]}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="h-fit">
        <CardHeader>
          <CardTitle className="text-base">Order summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2 text-sm">
            {cart.items.map((item) => (
              <div key={item.productId} className="flex justify-between">
                <span className="text-muted-foreground">
                  {item.name} × {item.quantity}
                </span>
                <span className="font-medium">
                  {formatCurrency(item.price * item.quantity, "USD")}
                </span>
              </div>
            ))}
            <Separator />
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatCurrency(cart.totals.subtotal, "USD")}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span>
              <span>
                {shippingCost > 0
                  ? formatCurrency(shippingCost, "USD")
                  : "Free"}
              </span>
            </div>
            {cart.totals.discount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <span>Discount</span>
                <span>-{formatCurrency(cart.totals.discount, "USD")}</span>
              </div>
            )}
            <div className="flex justify-between text-muted-foreground">
              <span>Tax</span>
              <span>{formatCurrency(cart.totals.tax, "USD")}</span>
            </div>
            <Separator />
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>{formatCurrency(correctedGrandTotal, "USD")}</span>
            </div>
          </div>

          <Button
            className="w-full"
            size="lg"
            onClick={onPlaceOrder}
            disabled={isPlacing}
          >
            {isPlacing ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Placing order...
              </>
            ) : (
              "Place order"
            )}
          </Button>

          <Button asChild variant="outline" size="sm" className="w-full">
            <Link href={ROUTES.cart}>Back to cart</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
