"use client";

import { useState } from "react";
import Link from "next/link";
import { Package, ArrowRight } from "lucide-react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { useOrders, useCancelOrder } from "@/features/orders";
import { EmptyState } from "@/components/shared/EmptyState";
import { Skeleton } from "@/components/shared/Skeleton";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { isCancellable } from "@/constants/orderStatus";
import { formatCurrency } from "@/utils/formatCurrency";
import { formatDate } from "@/utils/formatDate";
import { ROUTES } from "@/constants/routes";
import { toast } from "@/lib/toast";
import type { Order } from "@/features/orders/types";

function OrderCard({ order }: { order: Order }) {
  const cancel = useCancelOrder();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleCancel = async () => {
    try {
      await cancel.mutateAsync(order.id);
      toast.success("Order cancelled");
    } catch (err) {
      toast.error((err as Error).message ?? "Failed to cancel order");
    } finally {
      setConfirmOpen(false);
    }
  };

  return (
    <>
      <Card className="overflow-hidden transition-shadow hover:shadow-md">
        <CardContent className="p-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-muted/30 px-5 py-3">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="font-semibold">{order.id.toUpperCase()}</span>
              <span className="text-muted-foreground">
                {formatDate(order.createdAt)}
              </span>
            </div>
            <StatusBadge status={order.status} />
          </div>

          <div className="space-y-3 px-5 py-4">
            {order.items.map((item) => (
              <div key={item.productId} className="flex items-center gap-3">
                <div className="bg-muted relative size-14 overflow-hidden rounded-lg">
                  {item.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.thumbnail}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="text-muted-foreground flex h-full items-center justify-center text-lg font-bold">
                      {item.name.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <p className="line-clamp-1 text-sm font-medium">{item.name}</p>
                  <p className="text-muted-foreground text-xs">
                    {formatCurrency(item.price, "USD")} × {item.quantity}
                  </p>
                </div>
                <span className="text-sm font-semibold">
                  {formatCurrency(item.price * item.quantity, "USD")}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4">
            <div className="text-sm">
              <span className="text-muted-foreground">Total: </span>
              <span className="font-bold">
                {formatCurrency(order.grandTotal, "USD")}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {isCancellable(order.status) && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setConfirmOpen(true)}
                  disabled={cancel.isPending}
                >
                  {cancel.isPending ? "Cancelling..." : "Cancel"}
                </Button>
              )}
              <Button asChild size="sm" variant="outline">
                <Link href={ROUTES.orderDetail(order.id)}>
                  View details
                  <ArrowRight className="ml-1.5 size-3.5" />
                </Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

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
    </>
  );
}

function OrderListSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 3 }).map((_, index) => (
        <Card key={index}>
          <CardContent className="p-5">
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="mt-4 h-16 w-full" />
            <Skeleton className="mt-3 h-8 w-1/4" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function OrdersPageContent() {
  const { data, isLoading, isError, error } = useOrders();

  return (
    <PageWrapper className="py-8">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Your Orders</h1>
        <p className="text-muted-foreground">
          Track, manage, and review your past purchases.
        </p>
      </div>

      {isLoading ? (
        <OrderListSkeleton />
      ) : isError ? (
        <EmptyState
          title="Failed to load orders"
          description={error?.message ?? "Something went wrong. Please try again."}
          action={
            <Button onClick={() => window.location.reload()}>Try again</Button>
          }
        />
      ) : data?.data.length === 0 ? (
        <EmptyState
          title="No orders yet"
          description="You haven't placed any orders. Start shopping and your orders will appear here."
          icon={<Package className="size-8" />}
          action={
            <Button asChild>
              <Link href={ROUTES.products}>Start shopping</Link>
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          {data?.data.map((order) => <OrderCard key={order.id} order={order} />)}
        </div>
      )}
    </PageWrapper>
  );
}
