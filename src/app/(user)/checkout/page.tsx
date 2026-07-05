import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/PageWrapper";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <PageWrapper>
      <h1 className="text-2xl font-semibold tracking-tight">Checkout</h1>
      <p className="text-muted-foreground mt-2">
        Multi-step checkout: address, shipping, payment, review.
      </p>
    </PageWrapper>
  );
}
