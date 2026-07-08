"use client";

import Link from "next/link";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { CartItemRow } from "@/features/cart/components/CartItemRow";
import { CartSummary } from "@/features/cart/components/CartSummary";
import { useCart } from "@/features/cart/hooks/useCart";
import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/utils/formatCurrency";
import { ROUTES } from "@/constants/routes";

export function CartPageContent() {
  const cart = useCart();

  return (
    <PageWrapper className="py-8">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Your Cart</h1>
        <p className="text-muted-foreground">
          Review your items and proceed to checkout when ready.
        </p>
      </div>

      {cart.items.length === 0 ? (
        <EmptyState
          title="Your cart is empty"
          description="Looks like you haven't added anything yet. Explore our products and find what you need."
          icon={<ShoppingBag className="size-8" />}
          action={
            <Button asChild>
              <Link href={ROUTES.products}>
                Start shopping
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
          <div className="space-y-4">
            {cart.items.map((item) => (
              <CartItemRow
                key={item.productId}
                item={item}
                onQuantityChange={cart.setQuantity}
                onRemove={cart.remove}
              />
            ))}
            <p className="text-muted-foreground text-sm">
              Free shipping on orders over{" "}
              <span className="font-semibold">
                {formatCurrency(50, "USD")}
              </span>
              .
            </p>
          </div>
          <CartSummary totals={cart.totals} couponCode={cart.couponCode} />
        </div>
      )}
    </PageWrapper>
  );
}
