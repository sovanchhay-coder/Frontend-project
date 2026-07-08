import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { CheckCircle2, Package } from "lucide-react";

export const metadata: Metadata = { title: "Order Confirmed" };

export default function CheckoutConfirmationPage() {
  return (
    <PageWrapper className="py-8">
      <Card>
        <CardContent className="flex flex-col items-center p-10 text-center">
          <div className="bg-primary/10 text-primary mb-6 inline-flex size-16 items-center justify-center rounded-full">
            <CheckCircle2 className="size-8" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Order confirmed</h1>
          <p className="text-muted-foreground mt-3 max-w-md">
            Thank you for your purchase! Your order has been received and is
            being prepared. You will receive a confirmation email shortly.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link href={ROUTES.orders}>
                <Package className="mr-2 size-4" />
                View orders
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={ROUTES.products}>Continue shopping</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </PageWrapper>
  );
}
