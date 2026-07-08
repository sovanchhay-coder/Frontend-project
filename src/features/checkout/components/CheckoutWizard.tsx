"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCart } from "@/features/cart/hooks/useCart";
import { useCheckoutFlow } from "../hooks/useCheckoutFlow";
import { useShippingOptions } from "../hooks/useShippingOptions";
import { usePlaceOrder } from "../hooks/usePlaceOrder";
import { AddressStep } from "./AddressStep";
import { ShippingStep } from "./ShippingStep";
import { PaymentStep } from "./PaymentStep";
import { ReviewStep } from "./ReviewStep";
import { EmptyState } from "@/components/shared/EmptyState";
import { Skeleton } from "@/components/shared/Skeleton";
import { toast } from "@/lib/toast";
import { ROUTES } from "@/constants/routes";
import type { CheckoutStep, ShippingAddress, PaymentMethod } from "../types";

const steps: { id: CheckoutStep; label: string }[] = [
  { id: "address", label: "Address" },
  { id: "shipping", label: "Shipping" },
  { id: "payment", label: "Payment" },
  { id: "review", label: "Review" },
];

function Stepper({
  currentStep,
  onChange,
}: {
  currentStep: CheckoutStep;
  onChange: (step: CheckoutStep) => void;
}) {
  const currentIndex = steps.findIndex((s) => s.id === currentStep);
  return (
    <nav aria-label="Checkout steps" className="mb-8">
      <ol className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = index < currentIndex;
          const isCurrent = index === currentIndex;
          return (
            <li key={step.id} className="flex flex-1 items-center">
              <button
                type="button"
                onClick={() => onChange(step.id)}
                disabled={index > currentIndex}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  isCompleted || isCurrent
                    ? "text-foreground"
                    : "text-muted-foreground"
                } ${index > currentIndex ? "cursor-not-allowed" : "cursor-pointer"}`}
              >
                <span
                  className={`flex size-7 items-center justify-center rounded-full text-xs ${
                    isCompleted
                      ? "bg-success text-success-foreground"
                      : isCurrent
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {isCompleted ? <Check className="size-4" /> : index + 1}
                </span>
                <span className="hidden sm:inline">{step.label}</span>
              </button>
              {index < steps.length - 1 && (
                <div
                  className={`mx-2 h-0.5 flex-1 ${
                    index < currentIndex ? "bg-success" : "bg-muted"
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function CheckoutWizard() {
  const router = useRouter();
  const cart = useCart();
  const { state, goTo, setState } = useCheckoutFlow();
  const { data: shippingOptions, isLoading } = useShippingOptions();
  const placeOrder = usePlaceOrder();
  const [paymentId, setPaymentId] = useState<string | undefined>();

  if (cart.items.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        description="Add items to your cart before checking out."
        action={
          <Button asChild>
            <a href={ROUTES.products}>Browse products</a>
          </Button>
        }
      />
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  const selectedShipping = shippingOptions?.find(
    (o) => o.id === state.shippingOptionId,
  );
  const shippingPrice = selectedShipping?.price ?? 0;
  const correctedGrandTotal = Number(
    (
      cart.totals.subtotal -
      cart.totals.discount +
      cart.totals.tax +
      shippingPrice
    ).toFixed(2),
  );

  const handleAddressSubmit = (address: ShippingAddress) => {
    setState((prev) => ({ ...prev, address }));
    goTo("shipping");
  };

  const handleShippingSelect = (id: string) => {
    setState((prev) => ({ ...prev, shippingOptionId: id }));
  };

  const handlePaymentSelect = (method: PaymentMethod) => {
    setState((prev) => ({ ...prev, paymentMethod: method }));
  };

  const handlePlaceOrder = async () => {
    if (!state.address || !state.shippingOptionId || !state.paymentMethod) {
      toast.error("Please complete all checkout steps before placing your order.");
      return;
    }

    const result = await placeOrder.mutateAsync({
      address: state.address,
      shippingOptionId: state.shippingOptionId,
      paymentMethod: state.paymentMethod,
      couponCode: cart.couponCode,
      items: cart.items,
      totals: {
        ...cart.totals,
        shipping: shippingPrice,
        grandTotal: correctedGrandTotal,
      },
      paymentId,
    });
    cart.clear();
    router.push(`${ROUTES.checkoutConfirmation}?orderId=${result.orderId}`);
  };

  return (
    <div>
      <Stepper currentStep={state.step} onChange={goTo} />
      <Card>
        <CardContent className="p-6">
          {state.step === "address" && (
            <AddressStep
              value={state.address}
              onSubmit={handleAddressSubmit}
            />
          )}
          {state.step === "shipping" && (
            <ShippingStep
              selectedId={state.shippingOptionId}
              onSelect={handleShippingSelect}
              onContinue={() => goTo("payment")}
            />
          )}
          {state.step === "payment" && (
            <PaymentStep
              amount={correctedGrandTotal}
              selectedMethod={state.paymentMethod}
              onSelect={handlePaymentSelect}
              onQrReady={setPaymentId}
              onContinue={() => goTo("review")}
            />
          )}
          {state.step === "review" && (
            <ReviewStep
              address={state.address!}
              shippingOptionId={state.shippingOptionId!}
              paymentMethod={state.paymentMethod!}
              onPlaceOrder={handlePlaceOrder}
              isPlacing={placeOrder.isPending}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
