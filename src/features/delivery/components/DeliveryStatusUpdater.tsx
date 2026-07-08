"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ORDER_STATUS_LABELS,
  DELIVERY_UPDATABLE_STATUSES,
} from "@/constants/orderStatus";
import type { OrderStatus } from "@/constants/orderStatus";

export interface DeliveryStatusUpdaterProps {
  deliveryId: string;
  currentStatus: OrderStatus;
  notes?: string;
  onUpdateStatus: (status: OrderStatus) => void;
  onUpdateNotes: (notes: string) => void;
  isUpdating?: boolean;
}

/** Controls for a delivery staff member to update status and delivery notes. */
export function DeliveryStatusUpdater({
  deliveryId,
  currentStatus,
  notes = "",
  onUpdateStatus,
  onUpdateNotes,
  isUpdating,
}: DeliveryStatusUpdaterProps) {
  const [status, setStatus] = useState<OrderStatus | "">("");
  const [localNotes, setLocalNotes] = useState(notes);

  const handleStatusUpdate = () => {
    if (status) onUpdateStatus(status);
  };

  const handleNotesUpdate = () => {
    if (localNotes.trim() !== (notes ?? "")) {
      onUpdateNotes(localNotes.trim());
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Label htmlFor={`status-${deliveryId}`}>Update status</Label>
        <Select
          value={status || currentStatus}
          onValueChange={(value) => setStatus(value as OrderStatus)}
        >
          <SelectTrigger id={`status-${deliveryId}`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {DELIVERY_UPDATABLE_STATUSES.map((s) => (
              <SelectItem key={s} value={s}>
                {ORDER_STATUS_LABELS[s]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          onClick={handleStatusUpdate}
          disabled={!status || isUpdating}
          className="w-full"
        >
          {isUpdating ? "Updating..." : "Update status"}
        </Button>
      </div>

      <div className="space-y-3">
        <Label htmlFor={`notes-${deliveryId}`}>Delivery notes</Label>
        <Textarea
          id={`notes-${deliveryId}`}
          rows={4}
          value={localNotes}
          onChange={(event) => setLocalNotes(event.target.value)}
          placeholder="Add instructions, gate codes, or customer preferences..."
        />
        <Button
          variant="outline"
          className="w-full"
          onClick={handleNotesUpdate}
          disabled={localNotes.trim() === (notes ?? "") || isUpdating}
        >
          Save notes
        </Button>
      </div>
    </div>
  );
}
