import type { Metadata } from "next";
import { DeliveryDetailContent } from "@/features/delivery/components/DeliveryDetailContent";

export const metadata: Metadata = { title: "Delivery Details" };

export default function DeliveryDetailPage() {
  return <DeliveryDetailContent />;
}
