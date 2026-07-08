"use client";

import { Truck, Package, MapPin, Phone, Radio } from "lucide-react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { StatCard } from "@/components/dashboard/StatCard";
import { useAssignedDeliveries } from "@/features/delivery";
import { AssignedDeliveryCard } from "./AssignedDeliveryCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { Skeleton } from "@/components/shared/Skeleton";
import { Button } from "@/components/ui/button";

export function DeliveryDashboardContent() {
  const { data, isLoading, isError, error } = useAssignedDeliveries();

  const pending =
    data?.filter((d) => d.status !== "delivered" && d.status !== "cancelled")
      .length ?? 0;
  const completed = data?.filter((d) => d.status === "delivered").length ?? 0;
  const total = data?.length ?? 0;

  return (
    <PageWrapper contained={false} className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Delivery Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your assigned deliveries and update order status.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-emerald-600">
          <Radio className="size-4 animate-pulse" />
          Live updates
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Assigned today" value={total} icon={Truck} />
        <StatCard label="Pending" value={pending} icon={Package} />
        <StatCard label="Completed" value={completed} icon={MapPin} />
        <StatCard
          label="Success rate"
          value={`${total > 0 ? Math.round((completed / total) * 100) : 0}%`}
          icon={Phone}
        />
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-72 w-full" />
          ))}
        </div>
      ) : isError ? (
        <EmptyState
          title="Failed to load deliveries"
          description={error?.message ?? "Unable to fetch assigned deliveries."}
          action={
            <Button onClick={() => window.location.reload()}>Try again</Button>
          }
        />
      ) : data?.length === 0 ? (
        <EmptyState
          title="No assigned deliveries"
          description="You don't have any deliveries assigned right now. Check back later."
        />
      ) : data ? (
        <div className="grid gap-4 md:grid-cols-2">
          {data.map((delivery) => (
            <AssignedDeliveryCard key={delivery.id} delivery={delivery} />
          ))}
        </div>
      ) : null}
    </PageWrapper>
  );
}
