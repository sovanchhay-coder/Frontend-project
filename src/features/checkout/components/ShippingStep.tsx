"use client";

import { useShippingOptions } from "../hooks/useShippingOptions";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/shared/Skeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import { formatCurrency } from "@/utils/formatCurrency";
import { Truck } from "lucide-react";

export interface ShippingStepProps {
  selectedId?: string;
  onSelect: (id: string) => void;
  onContinue: () => void;
}

/** Shipping method selection for the checkout wizard. */
export function ShippingStep({ selectedId, onSelect, onContinue }: ShippingStepProps) {
  const { data: options, isLoading, isError, error } = useShippingOptions();

  if (isLoading) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (isError) {
    return (
      <EmptyState
        title="Failed to load shipping options"
        description={error?.message ?? "Please try again."}
      />
    );
  }

  return (
    <div className="space-y-4">
      {options?.map((option) => (
        <Card
          key={option.id}
          className={`cursor-pointer p-4 transition-all ${
            selectedId === option.id
              ? "ring-2 ring-primary"
              : "hover:bg-muted/50"
          }`}
          onClick={() => onSelect(option.id)}
          role="radio"
          aria-checked={selectedId === option.id}
        >
          <div className="flex items-start gap-4">
            <div className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-full">
              <Truck className="size-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="font-semibold">{option.label}</p>
                <p className="font-bold">
                  {option.price > 0
                    ? formatCurrency(option.price, "USD")
                    : "Free"}
                </p>
              </div>
              <p className="text-muted-foreground text-sm">
                {option.description}
              </p>
              <p className="text-muted-foreground mt-1 text-xs">
                Estimated delivery: {option.etaDays} business days
              </p>
            </div>
          </div>
        </Card>
      ))}

      <div className="flex justify-end pt-2">
        <Button type="button" onClick={onContinue} disabled={!selectedId}>
          Continue to payment
        </Button>
      </div>
    </div>
  );
}
