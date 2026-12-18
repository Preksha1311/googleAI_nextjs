"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ClipboardList,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
} from "lucide-react";
import { useBoardStore } from "@/store/board";
import { buildBoardWhatsAppUrl, formatOptionalPrice } from "@/lib/cms";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export function BoardDrawer() {
  const [mounted, setMounted] = useState(false);
  const { items, isOpen, setOpen, updateQuantity, removeItem, clearBoard } =
    useBoardStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const whatsappUrl = items.length > 0 ? buildBoardWhatsAppUrl(items) : "#";

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="flex flex-col p-0">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-[var(--color-primary)]" />
            Inquiry Board ({totalCount})
          </SheetTitle>
          <SheetDescription>
            Save lighting pieces and project references, then send your complete
            board on WhatsApp Business.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-surface)] text-[var(--color-primary)]">
                <ClipboardList className="h-8 w-8" />
              </div>
              <p className="font-display text-2xl font-semibold">
                Your Inquiry Board is empty
              </p>
              <p className="mt-2 max-w-xs text-sm text-[var(--color-muted)]">
                Add lighting fixtures from Products or project references from
                Projects to build your inquiry list.
              </p>
              <Button
                asChild
                className="mt-6"
                onClick={() => setOpen(false)}
              >
                <Link href="/products">Explore Products</Link>
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--color-border)]">
              {items.map((item) => {
                const priceLabel = formatOptionalPrice(
                  item.priceMinor ? item.priceMinor * item.quantity : null,
                  item.currencyMinorUnit ?? 2,
                  item.currencySymbol || "₹"
                );
                const href =
                  item.type === "project"
                    ? `/projects#${item.slug}`
                    : `/products/${item.slug}`;

                return (
                  <li key={item.key} className="flex gap-4 py-4">
                    {item.type === "project" ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpen(false)}
                        className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </a>
                    ) : (
                      <Link
                        href={href}
                        onClick={() => setOpen(false)}
                        className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                    )}

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <Badge variant="outline" className="text-[11px]">
                              {item.type === "project" ? "Project Ref" : "Product"}
                            </Badge>
                            {item.sku && (
                              <span className="text-[11px] text-[var(--color-muted)]">
                                SKU: {item.sku}
                              </span>
                            )}
                          </div>
                          {item.type === "project" ? (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setOpen(false)}
                              className="block font-display text-lg font-semibold leading-snug hover:text-[var(--color-primary)]"
                            >
                              {item.name}
                            </a>
                          ) : (
                            <Link
                              href={href}
                              onClick={() => setOpen(false)}
                              className="block font-display text-lg font-semibold leading-snug hover:text-[var(--color-primary)]"
                            >
                              {item.name}
                            </Link>
                          )}
                          {item.variantLabel && (
                            <p className="text-xs text-[var(--color-muted)]">
                              {item.variantLabel}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[var(--color-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-primary)]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-card)]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity - 1)
                            }
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="inline-flex h-9 w-9 items-center justify-center text-[var(--color-text)] hover:bg-[var(--color-surface)]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[2rem] select-none text-center text-sm font-semibold text-[var(--color-text)]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity + 1)
                            }
                            aria-label={`Increase quantity of ${item.name}`}
                            className="inline-flex h-9 w-9 items-center justify-center text-[var(--color-text)] hover:bg-[var(--color-surface)]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        {priceLabel && (
                          <span className="text-sm font-semibold text-[var(--color-text)]">
                            {priceLabel}
                          </span>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <SheetFooter>
          {items.length > 0 && (
            <Button asChild variant="whatsapp" size="lg" className="w-full">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-5 w-5" />
                Inquire Board on WhatsApp
              </a>
            </Button>
          )}
          <div className="flex items-center justify-between gap-2">
            <Button
              asChild
              variant="outline"
              size="sm"
              onClick={() => setOpen(false)}
              className="flex-1"
            >
              <Link href="/board">
                View Full Board
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
            {items.length > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={clearBoard}
                className="text-[var(--color-muted)]"
              >
                Clear
              </Button>
            )}
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
