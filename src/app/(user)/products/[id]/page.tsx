import { PageWrapper } from "@/components/layout/PageWrapper";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  return (
    <PageWrapper>
      <h1 className="text-2xl font-semibold tracking-tight">Product {id}</h1>
      <p className="text-muted-foreground mt-2">
        Product detail, specs, reviews, and related products.
      </p>
    </PageWrapper>
  );
}
