import React, { Suspense } from "react";
import type { Metadata } from "next";
import { buildThreeWayFilters, getAllProducts } from "@/lib/cms";
import { ProductFilterGrid } from "@/components/ProductFilterGrid";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Products",
  description:
    "All handcrafted lighting fixtures and artisan decor pieces from Parashar Handicrafts.",
};

export default async function ProductsPage() {
  const products = await getAllProducts();
  const filterConfig = buildThreeWayFilters(products);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
      <div className="mb-8 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
          All Products &rarr; Filters
        </p>
        <h1 className="font-display text-4xl font-bold text-[var(--color-text)] sm:text-5xl">
          All Products
        </h1>
        <p className="max-w-2xl text-base text-[var(--color-muted)]">
          Explore the complete Parashar Handicrafts catalog synced live from
          WooCommerce. Add fixtures to your Inquiry Board or inquire directly on
          WhatsApp.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-sm text-[var(--color-muted)]">
            Loading all products...
          </div>
        }
      >
        <ProductFilterGrid
          products={products}
          filterConfig={filterConfig}
          sidebarTitle="All Products Filters"
        />
      </Suspense>
    </div>
  );
}
