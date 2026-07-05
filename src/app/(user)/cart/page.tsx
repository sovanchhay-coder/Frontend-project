import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/PageWrapper";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <PageWrapper>
      <h1 className="text-2xl font-semibold tracking-tight">Your Cart</h1>
      <p className="text-muted-foreground mt-2">
        Cart items, quantities, and order summary.
      </p>
    </PageWrapper>
  );
}
