"use client";

import React, { useState } from "react";
import { MessageCircle, Minus, Plus, ShoppingBag } from "lucide-react";
import { buildWhatsAppOrderUrl, type StoreProduct } from "@/lib/cms";
import { useCartStore } from "@/store/cart";
import { Button } from "@/components/ui/button";

export function AddToCartControls({ product }: { product: StoreProduct }) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);

  const primaryImage = product.images?.[0]?.src || "/logo-mark.svg";
  const categoryName = product.categories?.[0]?.name || "Handcrafted";
  const priceMinor = Number(product.prices?.price || 0);
  const currencySymbol = product.prices?.currency_symbol || "₹";
  const currencyMinorUnit = product.prices?.currency_minor_unit ?? 2;

  function handleAdd() {
    addItem(
      {
        id: product.id,
        name: product.name,
        slug: product.slug,
        priceMinor,
        currencySymbol,
        currencyMinorUnit,
        image: primaryImage,
        category: categoryName,
      },
      quantity
    );
  }

  const singleWhatsAppUrl = buildWhatsAppOrderUrl([
    {
      id: product.id,
      name: product.name,
      slug: product.slug,
      quantity,
      priceMinor,
      currencyMinorUnit,
      currencySymbol,
    },
  ]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4">
        <div className="inline-flex min-h-[48px] items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-card)]">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="inline-flex h-12 w-12 items-center justify-center text-[var(--color-text)] hover:bg-[var(--color-surface)]"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-[2.5rem] select-none text-center text-base font-semibold text-[var(--color-text)]">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(99, q + 1))}
            aria-label="Increase quantity"
            className="inline-flex h-12 w-12 items-center justify-center text-[var(--color-text)] hover:bg-[var(--color-surface)]"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <Button
          type="button"
          size="lg"
          onClick={handleAdd}
          className="flex-1 sm:min-w-[200px]"
        >
          <ShoppingBag className="h-5 w-5" />
          Add to Cart
        </Button>
      </div>

      <Button asChild variant="whatsapp" size="lg" className="w-full">
        <a href={singleWhatsAppUrl} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="h-5 w-5" />
          Order This Piece via WhatsApp
        </a>
      </Button>
    </div>
  );
}
