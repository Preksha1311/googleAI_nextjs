import React from "react";
import Link from "next/link";
import { formatOptionalPrice, type StoreProduct } from "@/lib/cms";
import { CardSpotlight } from "@/components/aceternity/card-spotlight";
import { Badge } from "@/components/ui/badge";

export function ProductCard({ product }: { product: StoreProduct }) {
  const primaryImage = product.images?.[0]?.src || "/logo-mark.svg";
  const primaryAlt = product.images?.[0]?.alt || product.name;
  const categoryName = product.categories?.[0]?.name;
  const priceText = formatOptionalPrice(
    product.prices?.price,
    product.prices?.currency_minor_unit ?? 2,
    product.prices?.currency_symbol || "₹"
  );

  return (
    <CardSpotlight className="flex h-full flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="group/card flex h-full flex-col"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--color-surface)]">
          <img
            src={primaryImage}
            alt={primaryAlt}
            className="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-105"
          />
          {categoryName && (
            <div className="absolute left-3 top-3">
              <Badge
                variant="secondary"
                className="border-[#DDD2C3] bg-[#FAF6F0] text-[#1E1813] shadow-sm"
              >
                {categoryName}
              </Badge>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between gap-2 p-5">
          <h3 className="font-display text-2xl font-semibold leading-snug text-[var(--color-text)] transition-colors group-hover/card:text-[var(--color-primary)]">
            {product.name}
          </h3>

          {priceText && (
            <p className="text-base font-bold text-[var(--color-primary)]">
              {priceText}
            </p>
          )}
        </div>
      </Link>
    </CardSpotlight>
  );
}
