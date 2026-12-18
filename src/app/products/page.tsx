import React, { Suspense } from "react";
import type { Metadata } from "next";
import { buildThreeWayFilters, getAllProducts, type StoreProduct } from "@/lib/cms";
import { getCollectionByTagSlug } from "@/config/collections";
import { ProductFilterGrid } from "@/components/ProductFilterGrid";

export const dynamic = "force-dynamic";

function findWooTagName(products: StoreProduct[], tagSlug: string): string | null {
  const lowered = tagSlug.trim().toLowerCase();
  for (const product of products) {
    const match = product.tags.find((t) => t.slug.toLowerCase() === lowered);
    if (match) return match.name;
  }
  return null;
}

function prettifySlug(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}): Promise<Metadata> {
  const resolved = await searchParams;
  const tagSlug = (resolved?.tag || "").trim();

  if (tagSlug) {
    const collection = getCollectionByTagSlug(tagSlug);
    if (collection) {
      return {
        title: collection.metaTitle,
        description: collection.metaDescription,
      };
    }

    try {
      const products = await getAllProducts();
      const wooName = findWooTagName(products, tagSlug) || prettifySlug(tagSlug);
      return {
        title: `${wooName} — Products`,
        description: `Browse ${wooName} lighting fixtures crafted by Parashar Lighting.`,
      };
    } catch {
      const label = prettifySlug(tagSlug);
      return {
        title: `${label} — Products`,
        description: `Browse ${label} lighting fixtures crafted by Parashar Lighting.`,
      };
    }
  }

  return {
    title: "Products",
    description:
      "All handcrafted lighting fixtures, chandeliers, and bespoke decor pieces from Parashar Lighting.",
  };
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const [resolved, products] = await Promise.all([
    searchParams,
    getAllProducts(),
  ]);
  const filterConfig = buildThreeWayFilters(products);
  const tagSlug = (resolved?.tag || "").trim();
  const collection = getCollectionByTagSlug(tagSlug);
  const fallbackTagName = tagSlug
    ? findWooTagName(products, tagSlug) || prettifySlug(tagSlug)
    : null;

  const eyebrow = tagSlug ? "Collection" : "All Products → Filters";
  const heading = collection
    ? collection.seoName
    : fallbackTagName || "All Products";
  const description = collection
    ? collection.seoDescription
    : fallbackTagName
      ? `Showing handcrafted pieces tagged "${fallbackTagName}" from Parashar Lighting.`
      : "Explore the complete Parashar Lighting catalog synced live from WooCommerce. Add fixtures to your Inquiry Board or inquire directly on WhatsApp.";

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
      <div className="mb-8 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
          {eyebrow}
        </p>
        <h1 className="font-display text-4xl font-bold text-[var(--color-text)] sm:text-5xl">
          {heading}
        </h1>
        <p className="max-w-2xl text-base text-[var(--color-muted)]">
          {description}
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
