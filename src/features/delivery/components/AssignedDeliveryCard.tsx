"use client";

import Link from "next/link";
import { Truck, Package, MapPin, Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ORDER_STATUS_LABELS } from "@/constants/orderStatus";
import { formatDateTime } from "@/utils/formatDate";
import { ROUTES } from "@/constants/routes";
import type { OrderStatus } from "@/constants/orderStatus";
import type { Delivery } from "../types";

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

export interface AssignedDeliveryCardProps {
  delivery: Delivery;
}

/** Card summarising a delivery assignment for the delivery dashboard. */
export function AssignedDeliveryCard({ delivery }: AssignedDeliveryCardProps) {
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-md">
      <CardContent className="p-0">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-muted/30 px-5 py-3">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Truck className="text-primary size-4" />
            {delivery.id.toUpperCase()}
          </div>
          <Badge variant={statusVariant[delivery.status]}>
            {ORDER_STATUS_LABELS[delivery.status]}
          </Badge>
        </div>
        <div className="space-y-3 px-5 py-4 text-sm">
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
        </div>
        <div className="flex justify-end border-t px-5 py-3">
          <Button asChild size="sm" variant="outline">
            <Link href={ROUTES.deliveryDetail(delivery.id)}>
              Update status
              <ArrowRight className="ml-1.5 size-3.5" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
