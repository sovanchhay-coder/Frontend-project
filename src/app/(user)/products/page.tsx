import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/PageWrapper";

export const metadata: Metadata = { title: "Products" };

export default function ProductsPage() {
  return (
    <PageWrapper>
      <h1 className="text-2xl font-semibold tracking-tight">Products</h1>
      <p className="text-muted-foreground mt-2">
        Catalog with search, filters, and sorting.
      </p>
    </PageWrapper>
  );
}
