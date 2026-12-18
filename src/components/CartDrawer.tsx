"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { buildWhatsAppOrderUrl, formatMinorPrice } from "@/lib/cms";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export function CartDrawer() {
  const [mounted, setMounted] = useState(false);
  const { items, isOpen, setOpen, updateQuantity, removeItem, clearCart } =
    useCartStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const pricedSubtotal = items.reduce(
    (sum, item) =>
      item.priceMinor > 0 ? sum + item.priceMinor * item.quantity : sum,
    0
  );
  const hasUnpriced = items.some((item) => item.priceMinor <= 0);
  const symbol = items[0]?.currencySymbol || "₹";
  const minorUnit = items[0]?.currencyMinorUnit ?? 2;
  const whatsappUrl = items.length > 0 ? buildWhatsAppOrderUrl(items) : "#";

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="flex flex-col p-0">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[var(--color-primary)]" />
            Your Cart ({totalCount})
          </SheetTitle>
          <SheetDescription>
            Review your handcrafted pieces and send your order directly on
            WhatsApp Business.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-surface)] text-[var(--color-primary)]">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <p className="font-display text-2xl font-semibold">
                Your cart is empty
              </p>
              <p className="mt-2 max-w-xs text-sm text-[var(--color-muted)]">
                Explore our handcrafted wall lamps, table lamps, and decor
                pieces to start an order.
              </p>
              <Button
                asChild
                className="mt-6"
                onClick={() => setOpen(false)}
              >
                <Link href="/catalog">Browse Catalog</Link>
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--color-border)]">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 py-4">
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={() => setOpen(false)}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        {item.category && (
                          <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-muted)]">
                            {item.category}
                          </p>
                        )}
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={() => setOpen(false)}
                          className="font-display text-lg font-semibold leading-snug hover:text-[var(--color-primary)]"
                        >
                          {item.name}
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[var(--color-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-primary)]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-card)]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center text-[var(--color-text)] hover:bg-[var(--color-surface)]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[2rem] text-center text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          aria-label={`Increase quantity of ${item.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center text-[var(--color-text)] hover:bg-[var(--color-surface)]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[var(--color-text)]">
                        {item.priceMinor > 0
                          ? formatMinorPrice(
                              item.priceMinor * item.quantity,
                              item.currencyMinorUnit,
                              item.currencySymbol
                            )
                          : "Price on request"}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <SheetFooter>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--color-muted)]">Estimated Total</span>
              <span className="font-display text-2xl font-semibold text-[var(--color-text)]">
                {pricedSubtotal > 0
                  ? formatMinorPrice(pricedSubtotal, minorUnit, symbol)
                  : "On WhatsApp"}
              </span>
            </div>
            {hasUnpriced && (
              <p className="text-xs text-[var(--color-muted)]">
                Includes item(s) marked &ldquo;Price on request&rdquo; — final
                quote will be confirmed on WhatsApp.
              </p>
            )}
            <Button asChild variant="whatsapp" size="lg" className="w-full">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-5 w-5" />
                Order via WhatsApp Business
              </a>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clearCart}
              className="w-full text-[var(--color-muted)]"
            >
              Clear Cart
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
