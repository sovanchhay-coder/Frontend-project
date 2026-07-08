"use client";

import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/utils/formatCurrency";
import { ROUTES } from "@/constants/routes";
import type { CartItem } from "../types";

export interface CartItemRowProps {
  item: CartItem;
  onQuantityChange: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

/** Cart line item with quantity controls and remove action. */
export function CartItemRow({
  item,
  onQuantityChange,
  onRemove,
}: CartItemRowProps) {
  return (
    <div className="flex gap-4 rounded-2xl bg-white/60 p-4 shadow-sm ring-1 ring-foreground/5 transition-colors dark:bg-white/5">
      <Link
        href={ROUTES.productDetail(item.productId)}
        className="bg-muted relative block size-24 shrink-0 overflow-hidden rounded-xl"
      >
        {item.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.imageUrl}
            alt={item.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="text-muted-foreground flex h-full items-center justify-center text-2xl font-bold">
            {item.name.charAt(0)}
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <Link
            href={ROUTES.productDetail(item.productId)}
            className="hover:text-primary line-clamp-2 font-semibold transition-colors"
          >
            {item.name}
          </Link>
          <p className="text-muted-foreground mt-1 text-sm">
            {formatCurrency(item.price, "USD")} each
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-4">
          <div className="flex items-center rounded-lg border">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => onQuantityChange(item.productId, item.quantity - 1)}
              disabled={item.quantity <= 1}
              aria-label={`Decrease ${item.name} quantity`}
            >
              <Minus className="size-4" />
            </Button>
            <Input
              type="number"
              min={1}
              max={item.maxStock ?? 99}
              value={item.quantity}
              onChange={(event) =>
                onQuantityChange(
                  item.productId,
                  Math.max(1, Number(event.target.value)),
                )
              }
              className="h-8 w-12 border-0 bg-transparent p-0 text-center text-sm font-semibold shadow-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => onQuantityChange(item.productId, item.quantity + 1)}
              disabled={item.maxStock ? item.quantity >= item.maxStock : false}
              aria-label={`Increase ${item.name} quantity`}
            >
              <Plus className="size-4" />
            </Button>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-base font-bold">
              {formatCurrency(item.price * item.quantity, "USD")}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="text-muted-foreground hover:text-destructive"
              onClick={() => onRemove(item.productId)}
              aria-label={`Remove ${item.name} from cart`}
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
