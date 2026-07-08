import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout/Sidebar";

/** Delivery portal shell — sidebar + content area. */
export default function DeliveryLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh">
      <Sidebar />
      <main className="bg-muted/30 flex-1 pt-16 lg:pt-0">{children}</main>
    </div>
  );
}
