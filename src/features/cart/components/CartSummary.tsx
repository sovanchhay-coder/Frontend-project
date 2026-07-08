"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBag, Tag, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/utils/formatCurrency";
import { ROUTES } from "@/constants/routes";
import { useValidateCoupon } from "../hooks/useValidateCoupon";
import type { CartTotals } from "../types";

import { useAppDispatch } from "@/redux/hooks";
import { applyCoupon } from "@/redux/slices/cartSlice";

export interface CartSummaryProps {
  totals: CartTotals;
  couponCode?: string | null;
}

/** Cart totals summary with checkout call-to-action and coupon input. */
export function CartSummary({ totals, couponCode }: CartSummaryProps) {
  const dispatch = useAppDispatch();
  const [code, setCode] = useState(couponCode ?? "");
  const [feedback, setFeedback] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const validateCoupon = useValidateCoupon();

  const handleApply = async () => {
    setFeedback(null);
    if (!code.trim()) return;
    try {
      const result = await validateCoupon.mutateAsync({
        code: code.trim(),
        subtotal: totals.subtotal,
      });
      if (result.valid) {
        setFeedback({
          message: result.message ?? "Coupon applied.",
          type: "success",
        });
        dispatch(applyCoupon({ code: result.code, discount: result.discount }));
      } else {
        setFeedback({
          message: result.message ?? "Coupon is not valid.",
          type: "error",
        });
      }
    } catch {
      setFeedback({
        message: "Failed to validate coupon. Please try again.",
        type: "error",
      });
    }
  };

  const handleRemove = () => {
    setCode("");
    setFeedback(null);
    dispatch(applyCoupon({ code: null, discount: 0 }));
  };

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle>Order summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <span>Subtotal</span>
            <span>{formatCurrency(totals.subtotal, "USD")}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Shipping</span>
            <span>
              {totals.shipping > 0
                ? formatCurrency(totals.shipping, "USD")
                : "Free"}
            </span>
          </div>
          {totals.discount > 0 && (
            <div className="flex justify-between text-emerald-600">
              <span>Discount</span>
              <span>-{formatCurrency(totals.discount, "USD")}</span>
            </div>
          )}
          <div className="flex justify-between text-muted-foreground">
            <span>Tax</span>
            <span>{formatCurrency(totals.tax, "USD")}</span>
          </div>
        </div>

        <Separator />

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Tag className="text-muted-foreground size-4" />
            <span className="text-sm font-medium">Promo code</span>
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Enter code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              disabled={validateCoupon.isPending || Boolean(couponCode)}
              className="flex-1"
            />
            {couponCode ? (
              <Button variant="outline" size="icon" onClick={handleRemove} aria-label="Remove coupon">
                <X className="size-4" />
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={handleApply}
                disabled={validateCoupon.isPending || !code.trim()}
              >
                {validateCoupon.isPending ? "..." : "Apply"}
              </Button>
            )}
          </div>
          {feedback ? (
            <p
              className={`text-xs ${
                feedback.type === "success"
                  ? "text-emerald-600"
                  : "text-destructive"
              }`}
            >
              {feedback.message}
            </p>
          ) : null}
        </div>

        <Separator />

        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span>{formatCurrency(totals.grandTotal, "USD")}</span>
        </div>
        <Button asChild size="lg" className="w-full">
          <Link href={ROUTES.checkout}>
            Proceed to checkout
            <ArrowRight className="ml-2 size-4" />
          </Link>
        </Button>
        <Button asChild variant="outline" size="sm" className="w-full">
          <Link href={ROUTES.products}>
            <ShoppingBag className="mr-2 size-4" />
            Continue shopping
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
