import type { Metadata } from "next";
import { OrderDetailPageContent } from "./OrderDetailPageContent";

export const metadata: Metadata = { title: "Order Details" };

export default function OrderDetailPage() {
  return <OrderDetailPageContent />;
}
