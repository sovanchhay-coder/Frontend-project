"use client";

import { useEffect, useState } from "react";
import { Loader2, RefreshCw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { usePaymentStatus } from "../hooks/usePaymentStatus";
import { PaymentStatusBadge } from "./PaymentStatusBadge";
import { formatCurrency } from "@/utils/formatCurrency";
import { toast } from "@/lib/toast";

export interface BakongQrPanelProps {
  paymentId: string;
  qrImage: string;
  amount: number;
  expiresAt: string;
}

/** Bakong KHQR panel with countdown, status polling, and expiry handling. */
export function BakongQrPanel({
  paymentId,
  qrImage,
  amount,
  expiresAt,
}: BakongQrPanelProps) {
  const { data: statusData, isLoading } = usePaymentStatus(paymentId);
  const [remainingSeconds, setRemainingSeconds] = useState(() =>
    Math.max(0, Math.floor((new Date(expiresAt).getTime() - Date.now()) / 1000)),
  );

  const status = statusData?.status ?? "pending";
  const isExpired = remainingSeconds <= 0;

  useEffect(() => {
    if (status !== "pending") return;
    const interval = setInterval(() => {
      const seconds = Math.max(
        0,
        Math.floor((new Date(expiresAt).getTime() - Date.now()) / 1000),
      );
      setRemainingSeconds(seconds);
      if (seconds === 0) {
        toast.error("QR code expired", {
          description: "Please generate a new QR code to complete payment.",
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [expiresAt, status]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <Card>
      <CardContent className="space-y-4 p-6 text-center">
        <div className="flex items-center justify-center gap-2">
          <h4 className="font-semibold">Scan to pay with Bakong</h4>
          <PaymentStatusBadge status={status} />
        </div>

        <div className="bg-card mx-auto aspect-square w-56 overflow-hidden rounded-xl border p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={qrImage}
            alt="Bakong KHQR payment code"
            className="h-full w-full object-contain"
          />
        </div>

        <p className="text-2xl font-bold">{formatCurrency(amount, "USD")}</p>

        {isLoading && status === "pending" && (
          <div className="text-muted-foreground flex items-center justify-center gap-2 text-sm">
            <Loader2 className="size-4 animate-spin" />
            Waiting for payment...
          </div>
        )}

        {!isExpired && status === "pending" && (
          <Badge variant="outline">
            Expires in {formatTime(remainingSeconds)}
          </Badge>
        )}

        {isExpired && status === "pending" && (
          <div className="space-y-2">
            <p className="text-destructive text-sm">QR code expired</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.location.reload()}
            >
              <RefreshCw className="mr-1 size-3.5" />
              Generate new code
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
