"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ClipboardList,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
} from "lucide-react";
import { useBoardStore } from "@/store/board";
import { buildBoardWhatsAppUrl, formatOptionalPrice } from "@/lib/cms";
import { trackEvent } from "@/lib/analytics";
import { Button } from "@/components/ui/button";

export default function BoardPage() {
  const [mounted, setMounted] = useState(false);
  const { items, updateQuantity, removeItem, clearBoard } = useBoardStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
        <p className="text-sm text-muted-foreground">
          Loading Inquiry Board...
        </p>
      </div>
    );
  }

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const whatsappUrl = items.length > 0 ? buildBoardWhatsAppUrl(items) : "#";

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-foreground">
            Saved Selections
          </p>
          <h1 className="mt-1 font-display text-4xl font-bold text-foreground sm:text-5xl">
            Inquiry Board ({totalCount})
          </h1>
        </div>
        {items.length > 0 && (
          <Button type="button" variant="outline" onClick={clearBoard}>
            Clear Board
          </Button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-border bg-card p-14 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted text-foreground">
            <ClipboardList className="h-8 w-8" />
          </div>
          <h2 className="font-display text-3xl font-semibold text-foreground">
            No items on your board yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Add lighting fixtures and variants from Products to compile your
            inquiry list for WhatsApp Business.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link href="/products">Browse Products</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/collections">Explore Collections</Link>
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <ul className="divide-y divide-[var(--border)] rounded-2xl border border-border bg-card px-6 lg:col-span-8">
            {items.map((item) => {
              const priceLabel = formatOptionalPrice(
                item.priceMinor ? item.priceMinor * item.quantity : null,
                item.currencyMinorUnit ?? 2,
                item.currencySymbol || "₹"
              );
              const href = `/products/${item.slug}`;

              return (
                <li
                  key={item.key}
                  className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center"
                >
                  <Link
                    href={href}
                    className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-border bg-muted"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 space-y-1">
                    {item.sku && (
                      <span className="block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        SKU: {item.sku}
                      </span>
                    )}
                    <Link
                      href={href}
                      className="block font-display text-2xl font-semibold text-foreground hover:text-foreground"
                    >
                      {item.name}
                    </Link>
                    {item.variantLabel && (
                      <p className="text-xs text-muted-foreground">
                        {item.variantLabel}
                      </p>
                    )}
                    {priceLabel && (
                      <p className="text-sm font-semibold text-foreground">
                        {priceLabel}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <div className="inline-flex items-center rounded-lg border border-border bg-background">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.key, item.quantity - 1)
                        }
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="inline-flex h-10 w-10 items-center justify-center text-foreground hover:bg-muted"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="min-w-[2.25rem] select-none text-center text-sm font-semibold text-foreground">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.key, item.quantity + 1)
                        }
                        aria-label={`Increase quantity of ${item.name}`}
                        className="inline-flex h-10 w-10 items-center justify-center text-foreground hover:bg-muted"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="lg:col-span-4">
            <div className="space-y-4 rounded-2xl border border-border bg-muted p-6 lg:sticky lg:top-24">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                Send Inquiry
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Your board lists {totalCount} item
                {totalCount === 1 ? "" : "s"} with links, variants, and
                quantities. Tap below to open a pre-filled WhatsApp Business
                message.
              </p>
              <Button asChild variant="whatsapp" size="lg" className="w-full">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_inquiry_click", {
                      source: "inquiry_board",
                      item_count: totalCount,
                    })
                  }
                >
                  <MessageCircle className="h-5 w-5" />
                  Inquire Board on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
