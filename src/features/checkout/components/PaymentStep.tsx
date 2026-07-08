"use client";

import { useState } from "react";
import { CreditCard, Banknote, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { BakongQrPanel } from "@/features/payment/components/BakongQrPanel";
import { paymentService } from "@/features/payment/services/paymentService";
import { toast } from "@/lib/toast";
import type { PaymentMethod } from "../types";

export interface PaymentStepProps {
  amount: number;
  selectedMethod?: PaymentMethod;
  onSelect: (method: PaymentMethod) => void;
  onQrReady: (paymentId: string) => void;
  onContinue: () => void;
}

const methods: { id: PaymentMethod; label: string; description: string; icon: React.ComponentType<{ className?: string }> }[] = [
  {
    id: "bakong_khqr",
    label: "Bakong KHQR",
    description: "Scan and pay with any Bakong-supported banking app",
    icon: QrCode,
  },
  {
    id: "credit_card",
    label: "Credit / Debit card",
    description: "Pay securely with Visa, Mastercard, or JCB",
    icon: CreditCard,
  },
  {
    id: "cod",
    label: "Cash on delivery",
    description: "Pay when your order arrives",
    icon: Banknote,
  },
];

/** Payment method selection with Bakong KHQR generation. */
export function PaymentStep({
  amount,
  selectedMethod,
  onSelect,
  onQrReady,
  onContinue,
}: PaymentStepProps) {
  const [qrPayload, setQrPayload] = useState<{
    paymentId: string;
    qrImage: string;
    expiresAt: string;
  } | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateQr = async () => {
    setIsGenerating(true);
    try {
      const result = await paymentService.generateBakongQr({
        orderId: "pending",
        method: "bakong_khqr",
        amount,
      });
      setQrPayload(result);
      onQrReady(result.paymentId);
    } catch (error) {
      toast.error((error as Error).message ?? "Failed to generate QR code");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <RadioGroup
        value={selectedMethod}
        onValueChange={(value) => onSelect(value as PaymentMethod)}
        className="space-y-3"
      >
        {methods.map((method) => {
          const Icon = method.icon;
          return (
            <Card
              key={method.id}
              className={`cursor-pointer p-4 transition-all ${
                selectedMethod === method.id
                  ? "ring-2 ring-primary"
                  : "hover:bg-muted/50"
              }`}
              onClick={() => onSelect(method.id)}
            >
              <div className="flex items-start gap-4">
                <RadioGroupItem
                  value={method.id}
                  id={method.id}
                  className="mt-1"
                />
                <div className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-full">
                  <Icon className="size-5" />
                </div>
                <div className="flex-1">
                  <Label htmlFor={method.id} className="font-semibold">
                    {method.label}
                  </Label>
                  <p className="text-muted-foreground text-sm">
                    {method.description}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </RadioGroup>

      {selectedMethod === "bakong_khqr" && (
        <div className="space-y-3">
          {!qrPayload ? (
            <Button
              onClick={handleGenerateQr}
              disabled={isGenerating}
              className="w-full"
            >
              {isGenerating ? "Generating QR..." : "Generate Bakong KHQR"}
            </Button>
          ) : (
            <BakongQrPanel
              paymentId={qrPayload.paymentId}
              qrImage={qrPayload.qrImage}
              amount={amount}
              expiresAt={qrPayload.expiresAt}
            />
          )}
        </div>
      )}

      <div className="flex justify-end pt-2">
        <Button type="button" onClick={onContinue} disabled={!selectedMethod}>
          Continue to review
        </Button>
      </div>
    </div>
  );
}
