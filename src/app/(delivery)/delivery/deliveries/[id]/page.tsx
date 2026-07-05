import { PageWrapper } from "@/components/layout/PageWrapper";

interface DeliveryDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function DeliveryDetailPage({
  params,
}: DeliveryDetailPageProps) {
  const { id } = await params;
  return (
    <PageWrapper contained={false}>
      <h1 className="text-2xl font-semibold tracking-tight">Delivery {id}</h1>
      <p className="text-muted-foreground mt-2">
        Customer info, address, order detail, and status updater.
      </p>
    </PageWrapper>
  );
}
