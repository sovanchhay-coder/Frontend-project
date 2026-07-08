"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, MapPin, Phone, Package, Truck, Radio } from "lucide-react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/EmptyState";
import { Skeleton } from "@/components/shared/Skeleton";
import {
  useDelivery,
  useUpdateDeliveryStatus,
  useUpdateDeliveryNotes,
} from "@/features/delivery";
import { DeliveryStatusUpdater } from "./DeliveryStatusUpdater";
import { ORDER_STATUS_LABELS } from "@/constants/orderStatus";
import { formatDateTime } from "@/utils/formatDate";
import { ROUTES } from "@/constants/routes";
import type { OrderStatus } from "@/constants/orderStatus";

const statusVariant: Record<
  OrderStatus,
  "default" | "secondary" | "outline" | "destructive"
> = {
  order_placed: "default",
  order_confirmed: "secondary",
  packing: "secondary",
  shipping: "secondary",
  out_for_delivery: "outline",
  delivered: "outline",
  cancelled: "destructive",
};

export function DeliveryDetailContent() {
  const params = useParams();
  const id = typeof params.id === "string" ? params.id : "";
  const { data: delivery, isLoading, isError, error } = useDelivery(id);
  const updateStatus = useUpdateDeliveryStatus();
  const updateNotes = useUpdateDeliveryNotes();

  if (isLoading) {
    return (
      <PageWrapper contained={false} className="py-8">
        <Skeleton className="h-8 w-48" />
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </PageWrapper>
    );
  }

  if (isError || !delivery) {
    return (
      <PageWrapper contained={false} className="py-8">
        <EmptyState
          title="Delivery not found"
          description={
            error?.message ??
            "The delivery you are looking for does not exist or may have been removed."
          }
          action={
            <Button asChild>
              <Link href={ROUTES.deliveryDashboard}>Back to dashboard</Link>
            </Button>
          }
        />
      </PageWrapper>
    );
  }

  return (
    <PageWrapper contained={false} className="py-8">
      <Button asChild variant="ghost" size="sm" className="gap-1 pl-0">
        <Link href={ROUTES.deliveryDashboard}>
          <ArrowLeft className="size-4" />
          Back to dashboard
        </Link>
      </Button>

      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="text-3xl font-bold tracking-tight">
          {delivery.id.toUpperCase()}
        </h1>
        <div className="flex items-center gap-2 text-sm text-emerald-600">
          <Radio className="size-4 animate-pulse" />
          Live updates
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Truck className="text-primary size-5" />
                Delivery details
              </CardTitle>
              <Badge variant={statusVariant[delivery.status]}>
                {ORDER_STATUS_LABELS[delivery.status]}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Package className="text-muted-foreground mt-0.5 size-4" />
                <div>
                  <p className="text-muted-foreground text-xs">Order</p>
                  <p className="font-medium">{delivery.orderId.toUpperCase()}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="text-muted-foreground mt-0.5 size-4" />
                <div>
                  <p className="text-muted-foreground text-xs">Address</p>
                  <p className="font-medium">{delivery.customer.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="text-muted-foreground mt-0.5 size-4" />
                <div>
                  <p className="text-muted-foreground text-xs">Phone</p>
                  <p className="font-medium">{delivery.customer.phone}</p>
                </div>
              </div>
              {delivery.notes && (
                <p className="rounded-lg bg-muted/50 p-3 text-xs">
                  <span className="font-semibold">Note: </span>
                  {delivery.notes}
                </p>
              )}
              <p className="text-muted-foreground text-xs">
                Assigned {formatDateTime(delivery.assignedAt)}
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Update delivery</CardTitle>
          </CardHeader>
          <CardContent>
            <DeliveryStatusUpdater
              deliveryId={delivery.id}
              currentStatus={delivery.status}
              notes={delivery.notes}
              onUpdateStatus={(status) =>
                updateStatus.mutate({ deliveryId: delivery.id, status })
              }
              onUpdateNotes={(notes) =>
                updateNotes.mutate({ deliveryId: delivery.id, notes })
              }
              isUpdating={updateStatus.isPending || updateNotes.isPending}
            />
          </CardContent>
        </Card>
      </div>
    </PageWrapper>
  );
}
