import React, { Suspense } from "react";
import type { Metadata } from "next";
import { buildThreeWayFilters, getAllProducts } from "@/lib/cms";
import { ProductFilterGrid } from "@/components/ProductFilterGrid";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Category",
  description:
    "Browse handcrafted fixtures by Spatial placement, Fixture type, and Style / Theme.",
};

export default async function CategoryPage() {
  const products = await getAllProducts();
  const filterConfig = buildThreeWayFilters(products);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
      <div className="mb-8 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
          Curated Filtering
        </p>
        <h1 className="font-display text-4xl font-bold text-[var(--color-text)] sm:text-5xl">
          Browse by Category
        </h1>
        <p className="max-w-2xl text-base text-[var(--color-muted)]">
          Combine Spatial, Fixture, and Style / Theme filters to narrow down
          pieces for your project.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-sm text-[var(--color-muted)]">
            Loading filters and products...
          </div>
        }
      >
        <ProductFilterGrid
          products={products}
          filterConfig={filterConfig}
          sidebarTitle="Category Filters"
        />
      </Suspense>
    </div>
  );
}
