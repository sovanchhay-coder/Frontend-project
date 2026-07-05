import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/PageWrapper";

export const metadata: Metadata = { title: "Delivery Dashboard" };

export default function DeliveryDashboardPage() {
  return (
    <PageWrapper contained={false}>
      <h1 className="text-2xl font-semibold tracking-tight">
        Assigned Deliveries
      </h1>
      <p className="text-muted-foreground mt-2">
        Deliveries assigned to you, with customer and order details.
      </p>
    </PageWrapper>
  );
}
