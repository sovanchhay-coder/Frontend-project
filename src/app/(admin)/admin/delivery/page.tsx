import type { Metadata } from "next";
import { AdminDeliveryContent } from "@/features/admin/components/AdminDeliveryContent";

export const metadata: Metadata = { title: "Admin — Delivery" };

export default function AdminDeliveryPage() {
  return <AdminDeliveryContent />;
}
