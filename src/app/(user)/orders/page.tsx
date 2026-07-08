import type { Metadata } from "next";
import { OrdersPageContent } from "./OrdersPageContent";

export const metadata: Metadata = { title: "Your Orders" };

export default function OrdersPage() {
  return <OrdersPageContent />;
}
