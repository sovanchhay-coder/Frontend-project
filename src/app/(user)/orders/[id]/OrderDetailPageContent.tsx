"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Package,
  MapPin,
  CreditCard,
  Star,
  X,
} from "lucide-react";
import { useOrder, useOrderTracking, useCancelOrder } from "@/features/orders";
import { ReviewForm } from "@/features/review/components/ReviewForm";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/shared/Skeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import { StatusStepper } from "@/components/shared/StatusStepper";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { formatCurrency } from "@/utils/formatCurrency";
import { formatDateTime } from "@/utils/formatDate";
import { ROUTES } from "@/constants/routes";
import { isCancellable, ORDER_STATUS } from "@/constants/orderStatus";
import { toast } from "@/lib/toast";

function OrderReviewDialog({
  productId,
  productName,
  open,
  onOpenChange,
}: {
  productId: string;
  productName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Review {productName}</DialogTitle>
        </DialogHeader>
        <ReviewForm
          productId={productId}
          onSubmitted={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}

export function OrderDetailPageContent() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";
  const isTerminal = (status: string) =>
    status === ORDER_STATUS.delivered || status === ORDER_STATUS.cancelled;

  const { data: order, isLoading, isError, error } = useOrder(id, {
    refetchInterval: (query) =>
      isTerminal(query.state.data?.status ?? "") ? false : 15000,
  });
  const { data: tracking } = useOrderTracking(id);
  const cancel = useCancelOrder();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [reviewProduct, setReviewProduct] = useState<{
    id: string;
    name: string;
  } | null>(null);

  const handleCancel = async () => {
    if (!order) return;
    try {
      await cancel.mutateAsync(order.id);
      toast.success("Order cancelled");
    } catch (err) {
      toast.error((err as Error).message ?? "Failed to cancel order");
    } finally {
      setConfirmOpen(false);
    }
  };

  if (isLoading) {
    return (
      <PageWrapper className="py-8">
        <Skeleton className="h-8 w-40" />
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_22rem]">
          <div className="space-y-4">
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-60 w-full" />
          </div>
          <Skeleton className="h-80 w-full" />
        </div>
      </PageWrapper>
    );
  }

  if (isError || !order) {
    return (
      <PageWrapper className="py-8">
        <EmptyState
          title="Order not found"
          description={
            error?.message ??
            "The order you are looking for does not exist or may have been removed."
          }
          action={
            <Button asChild>
              <Link href={ROUTES.orders}>Back to orders</Link>
            </Button>
          }
        />
      </PageWrapper>
    );
  }

  const canReview = order.status === ORDER_STATUS.delivered;

  return (
    <PageWrapper className="py-8">
      <Button asChild variant="ghost" size="sm" className="gap-1 pl-0">
        <Link href={ROUTES.orders}>
          <ArrowLeft className="size-4" />
          Back to orders
        </Link>
      </Button>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
              <CardTitle className="text-lg">
                {order.id.toUpperCase()}
              </CardTitle>
              <div className="flex items-center gap-2">
                <StatusBadge status={order.status} />
                {isCancellable(order.status) && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setConfirmOpen(true)}
                  >
                    <X className="mr-1 size-3.5" />
                    Cancel
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-sm">
                Placed on {formatDateTime(order.createdAt)}
              </p>
              {order.items.map((item) => (
                <div
                  key={item.productId}
                  className="flex items-center gap-4 rounded-xl bg-muted/30 p-3"
                >
                  <div className="bg-muted relative size-16 overflow-hidden rounded-lg">
                    {item.thumbnail ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.thumbnail}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="text-muted-foreground flex h-full items-center justify-center text-xl font-bold">
                        {item.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-muted-foreground text-sm">
                      {formatCurrency(item.price, "USD")} × {item.quantity}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="font-semibold">
                      {formatCurrency(item.price * item.quantity, "USD")}
                    </span>
                    {canReview && (
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() =>
                          setReviewProduct({
                            id: item.productId,
                            name: item.name,
                          })
                        }
                      >
                        <Star className="mr-1 size-3.5 fill-amber-400 text-amber-400" />
                        Review
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <MapPin className="size-5" />
                Shipping address
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground space-y-1 text-sm">
              <p className="font-semibold text-foreground">
                {order.shippingAddress.fullName}
              </p>
              <p>{order.shippingAddress.line1}</p>
              <p>{order.shippingAddress.line2}</p>
              <p>
                {order.shippingAddress.city},{" "}
                {order.shippingAddress.country}
              </p>
              <p>{order.shippingAddress.phone}</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Package className="size-5" />
                Tracking
              </CardTitle>
            </CardHeader>
            <CardContent>
              <StatusStepper
                status={order.status}
                timestamps={Object.fromEntries(
                  (tracking?.events ?? []).map((event) => [
                    event.status,
                    formatDateTime(event.timestamp),
                  ]),
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <CreditCard className="size-5" />
                Order summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>{formatCurrency(order.subtotal, "USD")}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>
                  {order.shipping > 0
                    ? formatCurrency(order.shipping, "USD")
                    : "Free"}
                </span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Discount</span>
                  <span>-{formatCurrency(order.discount, "USD")}</span>
                </div>
              )}
              <div className="flex justify-between text-muted-foreground">
                <span>Tax</span>
                <span>{formatCurrency(order.tax, "USD")}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>{formatCurrency(order.grandTotal, "USD")}</span>
              </div>
              <p className="text-muted-foreground text-xs">
                Paid via {order.paymentMethod.replace(/_/g, " ")}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Cancel order?"
        description="You can only cancel an order before it enters packing. This action cannot be undone."
        confirmLabel="Yes, cancel order"
        destructive
        loading={cancel.isPending}
        onConfirm={handleCancel}
      />

      {reviewProduct && (
        <OrderReviewDialog
          productId={reviewProduct.id}
          productName={reviewProduct.name}
          open={Boolean(reviewProduct)}
          onOpenChange={(open) => !open && setReviewProduct(null)}
        />
      )}
    </PageWrapper>
  );
}
