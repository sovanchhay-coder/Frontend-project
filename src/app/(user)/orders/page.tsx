import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/PageWrapper";

export const metadata: Metadata = { title: "Orders" };

export default function OrdersPage() {
  return (
    <PageWrapper>
      <h1 className="text-2xl font-semibold tracking-tight">Order History</h1>
      <p className="text-muted-foreground mt-2">
        Your past and current orders.
      </p>
    </PageWrapper>
  );
}
