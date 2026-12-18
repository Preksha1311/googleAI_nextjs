"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { formatMinorPrice, type StoreProduct } from "@/lib/cms";
import { useCartStore } from "@/store/cart";
import { CardSpotlight } from "@/components/aceternity/card-spotlight";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export function ProductCard({ product }: { product: StoreProduct }) {
  const addItem = useCartStore((s) => s.addItem);

  const primaryImage =
    product.images?.[0]?.src ||
    "/logo-mark.svg";
  const primaryAlt =
    product.images?.[0]?.alt || product.name;
  const categoryName = product.categories?.[0]?.name || "Handcrafted";
  const priceMinor = Number(product.prices?.price || 0);
  const priceText = formatMinorPrice(
    product.prices?.price || "0",
    product.prices?.currency_minor_unit ?? 2,
    product.prices?.currency_symbol || "₹"
  );

  function handleAddToCart() {
    addItem({
      id: product.id,
      name: product.name,
      slug: product.slug,
      priceMinor,
      currencySymbol: product.prices?.currency_symbol || "₹",
      currencyMinorUnit: product.prices?.currency_minor_unit ?? 2,
      image: primaryImage,
      category: categoryName,
    });
  }

  return (
    <CardSpotlight className="flex h-full flex-col">
      <Link
        href={`/product/${product.slug}`}
        className="group/img relative block aspect-[4/5] w-full overflow-hidden bg-[var(--color-surface)]"
      >
        <img
          src={primaryImage}
          alt={primaryAlt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover/img:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <Badge variant="secondary" className="bg-[#FAF6F0] text-[#1E1813] border-[#DDD2C3] shadow-sm">
            {categoryName}
          </Badge>
        </div>
      </Link>

      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/product/${product.slug}`}
            className="hover:text-[var(--color-primary)]"
          >
            <CardTitle className="text-2xl">{product.name}</CardTitle>
          </Link>
        </div>
      </CardHeader>

      <CardContent className="flex-1 pb-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-lg font-bold text-[var(--color-primary)]">
            {priceText}
          </p>
          <Badge variant={product.is_in_stock ? "outline" : "default"}>
            {product.is_in_stock ? "In Stock" : "Made to Order"}
          </Badge>
        </div>
      </CardContent>

      <CardFooter className="gap-2 pt-0">
        <Button
          type="button"
          onClick={handleAddToCart}
          className="flex-1"
        >
          <ShoppingBag className="h-4 w-4" />
          Add to Cart
        </Button>
        <Button asChild variant="outline">
          <Link href={`/product/${product.slug}`}>Details</Link>
        </Button>
      </CardFooter>
    </CardSpotlight>
  );
}
