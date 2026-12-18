"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  ClipboardPlus,
  MessageCircle,
  Minus,
  Plus,
} from "lucide-react";
import {
  buildSingleProductWhatsAppUrl,
  formatOptionalPrice,
  SITE_URL,
  type ProductVariationDetail,
  type StoreProduct,
} from "@/lib/cms";
import { useBoardStore } from "@/store/board";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ProductDetailClientProps {
  product: StoreProduct;
  variations: ProductVariationDetail[];
}

export function ProductDetailClient({
  product,
  variations,
}: ProductDetailClientProps) {
  const addItem = useBoardStore((s) => s.addItem);

  const gallery = useMemo(() => {
    if (product.images && product.images.length > 0) {
      return product.images;
    }
    return [
      {
        id: 0,
        src: "/logo-mark.svg",
        thumbnail: "/logo-mark.svg",
        name: product.name,
        alt: product.name,
      },
    ];
  }, [product.images, product.name]);

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState<number | null>(
    variations.length > 0 ? variations[0].id : null
  );
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const activeVariant = useMemo(
    () => variations.find((v) => v.id === selectedVariantId) || null,
    [variations, selectedVariantId]
  );

  const displayedImage =
    activeVariant?.image && selectedImageIdx === 0
      ? activeVariant.image
      : gallery[selectedImageIdx]?.src || gallery[0].src;

  const displayedAlt = gallery[selectedImageIdx]?.alt || product.name;

  const priceMinor = activeVariant
    ? activeVariant.priceMinor
    : Number(product.prices?.price || 0);
  const currencySymbol =
    activeVariant?.currencySymbol || product.prices?.currency_symbol || "₹";
  const currencyMinorUnit =
    activeVariant?.currencyMinorUnit ??
    product.prices?.currency_minor_unit ??
    2;

  const optionalPrice = formatOptionalPrice(
    priceMinor,
    currencyMinorUnit,
    currencySymbol
  );

  const displayedSku = activeVariant?.sku || product.sku || "";

  // Non-variation attributes + dimensions/weight/brand for Technical Specifications table
  const technicalSpecs = useMemo(() => {
    const rows: Array<{ label: string; value: string }> = [];

    for (const attr of product.attributes || []) {
      if (attr.has_variations) continue;
      const values = attr.terms.map((t) => t.name).filter(Boolean);
      if (values.length > 0) {
        rows.push({ label: attr.name, value: values.join(", ") });
      }
    }

    if (product.brands && product.brands.length > 0) {
      rows.push({
        label: "Brand / Studio",
        value: product.brands.map((b) => b.name).join(", "),
      });
    }

    if (
      product.formatted_dimensions &&
      product.formatted_dimensions !== "N/A"
    ) {
      rows.push({ label: "Dimensions", value: product.formatted_dimensions });
    }

    if (product.formatted_weight && product.formatted_weight !== "N/A") {
      rows.push({ label: "Weight", value: product.formatted_weight });
    }

    if (displayedSku) {
      rows.push({ label: "SKU", value: displayedSku });
    }

    return rows;
  }, [product, displayedSku]);

  const singleWhatsAppUrl = buildSingleProductWhatsAppUrl({
    name: product.name,
    slug: product.slug,
    variantLabel: activeVariant?.label,
    sku: displayedSku || undefined,
    quantity,
    priceLabel: optionalPrice,
  });

  function handleAddToBoard() {
    addItem(
      {
        type: "product",
        id: product.id,
        name: product.name,
        slug: product.slug,
        image: displayedImage,
        variantId: activeVariant?.id,
        variantLabel: activeVariant?.label,
        sku: displayedSku || undefined,
        productUrl: `${SITE_URL}/products/${product.slug}`,
        priceMinor: priceMinor > 0 ? priceMinor : undefined,
        currencySymbol,
        currencyMinorUnit,
      },
      { quantity, openDrawer: true }
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* Left: Interactive Image Gallery */}
      <div className="space-y-4 lg:col-span-6">
        <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)]">
          <img
            src={displayedImage}
            alt={displayedAlt}
            className="h-full w-full object-cover"
          />
        </div>

        {gallery.length > 1 && (
          <div className="grid grid-cols-4 gap-3">
            {gallery.map((img, idx) => (
              <button
                key={img.id || idx}
                type="button"
                onClick={() => setSelectedImageIdx(idx)}
                aria-label={`View image ${idx + 1} of ${product.name}`}
                className={cn(
                  "aspect-square overflow-hidden rounded-xl border-2 bg-[var(--color-surface)] transition-all",
                  idx === selectedImageIdx
                    ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/20"
                    : "border-[var(--color-border)] opacity-80 hover:opacity-100"
                )}
              >
                <img
                  src={img.thumbnail || img.src}
                  alt={img.alt || product.name}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right: Product Info, Variants, Board + WhatsApp CTAs, Technical Specs */}
      <div className="space-y-6 lg:col-span-6">
        <div className="flex flex-wrap items-center gap-2">
          {product.categories.map((cat) => (
            <Badge key={cat.id} variant="secondary">
              {cat.name}
            </Badge>
          ))}
          {product.tags.map((tag) => (
            <Badge key={tag.id} variant="outline">
              #{tag.name}
            </Badge>
          ))}
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-4xl font-bold leading-tight text-[var(--color-text)] sm:text-5xl">
            {product.name}
          </h1>

          {(optionalPrice || displayedSku) && (
            <div className="flex flex-wrap items-center gap-4 pt-1">
              {optionalPrice && (
                <p className="text-3xl font-bold text-[var(--color-primary)]">
                  {optionalPrice}
                </p>
              )}
              {displayedSku && (
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                  SKU: {displayedSku}
                </span>
              )}
            </div>
          )}
        </div>

        {product.short_description && (
          <div
            className="text-base leading-relaxed text-[var(--color-text)] [&_p]:mb-3"
            dangerouslySetInnerHTML={{ __html: product.short_description }}
          />
        )}

        {/* Variant Selector (for variable products) */}
        {variations.length > 0 && (
          <div className="space-y-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/70 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Select Variant
            </p>
            <div className="flex flex-wrap gap-2">
              {variations.map((variant) => {
                const selected = variant.id === selectedVariantId;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => {
                      setSelectedVariantId(variant.id);
                      setSelectedImageIdx(0);
                    }}
                    className={cn(
                      "min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors",
                      selected
                        ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                        : "border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text)] hover:bg-[var(--color-surface)]"
                    )}
                  >
                    {variant.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Inquiry Board & WhatsApp Controls */}
        <div className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm">
          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex min-h-[48px] items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-base)]">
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
              onClick={handleAddToBoard}
              className="flex-1 sm:min-w-[220px]"
            >
              {justAdded ? (
                <>
                  <Check className="h-5 w-5" />
                  Added to Inquiry Board
                </>
              ) : (
                <>
                  <ClipboardPlus className="h-5 w-5" />
                  Add to Inquiry Board
                </>
              )}
            </Button>
          </div>

          <Button asChild variant="whatsapp" size="lg" className="w-full">
            <a
              href={singleWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-5 w-5" />
              Inquire on WhatsApp
            </a>
          </Button>
        </div>

        {/* Product Description */}
        {product.description && (
          <div className="space-y-2 border-t border-[var(--color-border)] pt-6">
            <h2 className="font-display text-2xl font-semibold text-[var(--color-text)]">
              Description
            </h2>
            <div
              className="space-y-3 text-sm leading-relaxed text-[var(--color-muted)] [&_p]:mb-3"
              dangerouslySetInnerHTML={{ __html: product.description }}
            />
          </div>
        )}

        {/* Technical Details Specification Table */}
        <div className="space-y-3 border-t border-[var(--color-border)] pt-6">
          <h2 className="font-display text-2xl font-semibold text-[var(--color-text)]">
            Technical Details
          </h2>
          {technicalSpecs.length > 0 ? (
            <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-card)]">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-[var(--color-border)]">
                  {technicalSpecs.map((spec) => (
                    <tr key={spec.label}>
                      <th
                        scope="row"
                        className="w-2/5 bg-[var(--color-surface)]/70 px-4 py-3 font-semibold text-[var(--color-text)]"
                      >
                        {spec.label}
                      </th>
                      <td className="px-4 py-3 text-[var(--color-muted)]">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/50 px-4 py-3 text-sm text-[var(--color-muted)]">
              Detailed dimensions, finish notes, and electrical specifications
              are available upon request via WhatsApp or your Inquiry Board.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
