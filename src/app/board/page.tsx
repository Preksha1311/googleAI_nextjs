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
import { Badge } from "@/components/ui/badge";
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
        <p className="text-sm text-[var(--color-muted)]">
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
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
            Saved Selections
          </p>
          <h1 className="mt-1 font-display text-4xl font-bold text-[var(--color-text)] sm:text-5xl">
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
        <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-14 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-surface)] text-[var(--color-primary)]">
            <ClipboardList className="h-8 w-8" />
          </div>
          <h2 className="font-display text-3xl font-semibold text-[var(--color-text)]">
            No items on your board yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--color-muted)]">
            Add products from our catalog or project references from the
            Projects gallery to compile your inquiry.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link href="/products">Browse Products</Link>
            </Button>
            <Button asChild variant="outline">
              <a href="/projects" target="_blank" rel="noopener noreferrer">
                Open Projects Gallery
              </a>
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <ul className="divide-y divide-[var(--color-border)] rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] px-6 lg:col-span-8">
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
                <li
                  key={item.key}
                  className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center"
                >
                  {item.type === "project" ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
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
                      className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </Link>
                  )}

                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline">
                        {item.type === "project" ? "Project Ref" : "Product"}
                      </Badge>
                      {item.sku && (
                        <span className="text-xs text-[var(--color-muted)]">
                          SKU: {item.sku}
                        </span>
                      )}
                    </div>
                    {item.type === "project" ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block font-display text-2xl font-semibold text-[var(--color-text)] hover:text-[var(--color-primary)]"
                      >
                        {item.name}
                      </a>
                    ) : (
                      <Link
                        href={href}
                        className="block font-display text-2xl font-semibold text-[var(--color-text)] hover:text-[var(--color-primary)]"
                      >
                        {item.name}
                      </Link>
                    )}
                    {item.variantLabel && (
                      <p className="text-xs text-[var(--color-muted)]">
                        {item.variantLabel}
                      </p>
                    )}
                    {priceLabel && (
                      <p className="text-sm font-semibold text-[var(--color-primary)]">
                        {priceLabel}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <div className="inline-flex items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-base)]">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.key, item.quantity - 1)
                        }
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="inline-flex h-10 w-10 items-center justify-center text-[var(--color-text)] hover:bg-[var(--color-surface)]"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="min-w-[2.25rem] select-none text-center text-sm font-semibold text-[var(--color-text)]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.key, item.quantity + 1)
                        }
                        aria-label={`Increase quantity of ${item.name}`}
                        className="inline-flex h-10 w-10 items-center justify-center text-[var(--color-text)] hover:bg-[var(--color-surface)]"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-primary)]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="lg:col-span-4">
            <div className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:sticky lg:top-24">
              <h2 className="font-display text-2xl font-semibold text-[var(--color-text)]">
                Send Inquiry
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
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
