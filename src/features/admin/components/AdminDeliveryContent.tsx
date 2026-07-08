"use client";

import { useState } from "react";
import { Truck } from "lucide-react";
import { AdminPageShell } from "@/components/layout/AdminPageShell";
import { DataTable } from "@/components/tables/DataTable";
import { DataTablePagination } from "@/components/tables/DataTablePagination";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/shared/Skeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import { useAdminDeliveries, useAssignDriver } from "../hooks/useAdmin";
import type { DeliveryRow } from "../services/adminService";
import type { DataTableColumn } from "@/components/tables/DataTable";
import { ORDER_STATUS_LABELS } from "@/constants/orderStatus";
import { formatDate } from "@/utils/formatDate";

export function AdminDeliveryContent() {
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [selectedDelivery, setSelectedDelivery] = useState<DeliveryRow | null>(null);
  const [driver, setDriver] = useState("");

  const { data, isLoading, isError, error } = useAdminDeliveries(page, pageSize);
  const assign = useAssignDriver();

  const deliveries = data?.data ?? [];
  const total = data?.total ?? 0;

  const statusBadgeVariant = (status: string) => {
    switch (status) {
      case "delivered":
        return "default";
      case "cancelled":
        return "destructive";
      case "order_placed":
        return "secondary";
      default:
        return "outline";
    }
  };

  const columns: DataTableColumn<DeliveryRow>[] = [
    { key: "id", header: "Delivery ID", render: (row) => row.id.toUpperCase() },
    { key: "orderId", header: "Order ID", render: (row) => row.orderId.toUpperCase() },
    { key: "driver", header: "Driver", render: (row) => row.driver },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <Badge variant={statusBadgeVariant(row.status)}>
          {ORDER_STATUS_LABELS[row.status] ?? row.status}
        </Badge>
      ),
    },
    {
      key: "updatedAt",
      header: "Updated",
      render: (row) => formatDate(row.updatedAt),
    },
    {
      key: "actions",
      header: "Actions",
      className: "text-right",
      render: (row) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setSelectedDelivery(row);
            setDriver(row.driver === "Unassigned" ? "" : row.driver);
          }}
        >
          <Truck className="mr-1.5 size-4" />
          Assign driver
        </Button>
      ),
    },
  ];

  const handleAssign = () => {
    if (selectedDelivery && driver.trim()) {
      assign.mutate(
        { id: selectedDelivery.id, driver: driver.trim() },
        { onSuccess: () => setSelectedDelivery(null) },
      );
    }
  };

  return (
    <AdminPageShell
      title="Delivery Management"
      description="Assign delivery staff and monitor fulfillment."
    >
      {isLoading ? (
        <Skeleton className="h-80 w-full" />
      ) : isError ? (
        <EmptyState
          title="Failed to load deliveries"
          description={error?.message ?? "Something went wrong."}
          action={<Button onClick={() => window.location.reload()}>Try again</Button>}
        />
      ) : (
        <>
          <DataTable
            columns={columns}
            data={deliveries}
            getRowId={(row) => row.id}
            emptyMessage="No deliveries found."
          />
          <DataTablePagination
            page={page}
            pageSize={pageSize}
            total={total}
            onPageChange={setPage}
            className="mt-4"
          />
        </>
      )}

      <Dialog open={!!selectedDelivery} onOpenChange={() => setSelectedDelivery(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign driver</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="driver">Driver name</Label>
              <Input
                id="driver"
                value={driver}
                onChange={(event) => setDriver(event.target.value)}
                placeholder="e.g. Vibol Sen"
              />
            </div>
            <div className="flex justify-end">
              <Button type="button" onClick={handleAssign} disabled={assign.isPending || !driver.trim()}>
                Assign
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </AdminPageShell>
  );
}
