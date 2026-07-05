import { PageWrapper } from "@/components/layout/PageWrapper";

export default function CheckoutConfirmationPage() {
  return (
    <PageWrapper>
      <h1 className="text-2xl font-semibold tracking-tight">Order Confirmed</h1>
      <p className="text-muted-foreground mt-2">
        Thank you! Your order confirmation and next steps appear here.
      </p>
    </PageWrapper>
  );
}
