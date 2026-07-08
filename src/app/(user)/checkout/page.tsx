import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { CheckoutWizard } from "@/features/checkout/components/CheckoutWizard";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <PageWrapper className="py-8">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Checkout</h1>
        <p className="text-muted-foreground">
          Complete your purchase in a few simple steps.
        </p>
      </div>
      <CheckoutWizard />
    </PageWrapper>
  );
}
