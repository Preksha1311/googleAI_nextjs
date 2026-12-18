import React from "react";
import type { Metadata } from "next";
import { getProductCategories, getProducts } from "@/lib/cms";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Catalog",
  description:
    "Browse handcrafted wall lamps, table lamps, and artisan decor from Parashar Handicrafts.",
};

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const [products, categories] = await Promise.all([
    getProducts({ perPage: 100 }),
    getProductCategories(),
  ]);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
      <div className="mb-8 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
          Full Collection
        </p>
        <h1 className="font-display text-4xl font-bold sm:text-5xl">
          Handcrafted Catalog
        </h1>
        <p className="max-w-2xl text-base text-[var(--color-muted)]">
          Every piece is synced live from our studio inventory. Add items to
          your cart and confirm your order directly on WhatsApp Business.
        </p>
      </div>

      <CatalogBrowser
        products={products}
        categories={categories}
        initialCategory={resolvedSearchParams.category || "all"}
      />
    </div>
  );
}
