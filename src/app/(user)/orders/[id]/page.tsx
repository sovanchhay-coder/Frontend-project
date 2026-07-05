import { PageWrapper } from "@/components/layout/PageWrapper";

interface OrderDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function OrderDetailPage({
  params,
}: OrderDetailPageProps) {
  const { id } = await params;
  return (
    <PageWrapper>
      <h1 className="text-2xl font-semibold tracking-tight">Order {id}</h1>
      <p className="text-muted-foreground mt-2">
        Order detail and delivery tracking timeline.
      </p>
    </PageWrapper>
  );
}
