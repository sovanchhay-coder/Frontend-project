import { PageWrapper } from "@/components/layout/PageWrapper";

export default function HomePage() {
  return (
    <PageWrapper>
      <h1 className="text-2xl font-semibold tracking-tight">SVC Store</h1>
      <p className="text-muted-foreground mt-2">
        Storefront home — hero, categories, and featured products land here.
      </p>
    </PageWrapper>
  );
}
