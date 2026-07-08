import type { Metadata } from "next";
import { DeliveryDashboardContent } from "@/features/delivery/components/DeliveryDashboardContent";

export const metadata: Metadata = { title: "Delivery Dashboard" };

export default function DeliveryDashboardPage() {
  return <DeliveryDashboardContent />;
}
