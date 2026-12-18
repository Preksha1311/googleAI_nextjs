"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { StoreCategory, StoreProduct } from "@/lib/cms";
import { ProductCard } from "@/components/ProductCard";
import { cn } from "@/lib/utils";

interface CatalogBrowserProps {
  products: StoreProduct[];
  categories: StoreCategory[];
  initialCategory?: string;
}

export function CatalogBrowser({
  products,
  categories,
  initialCategory = "all",
}: CatalogBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCat =
        selectedCategory === "all" ||
        p.categories.some((c) => c.slug === selectedCategory);
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categories.some((c) => c.name.toLowerCase().includes(q)) ||
        p.tags.some((t) => t.name.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [products, selectedCategory, query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div
          role="group"
          aria-label="Filter by category"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "min-h-[44px] rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
              selectedCategory === "all"
                ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                : "border-[var(--color-border)] bg-[var(--color-base)] text-[var(--color-text)] hover:bg-[var(--color-surface)]"
            )}
          >
            All ({products.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={cn(
                "min-h-[44px] rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                selectedCategory === cat.slug
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                  : "border-[var(--color-border)] bg-[var(--color-base)] text-[var(--color-text)] hover:bg-[var(--color-surface)]"
              )}
            >
              {cat.name} ({cat.count})
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <label htmlFor="catalog-search" className="sr-only">
            Search handcrafted products
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" />
          <input
            id="catalog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lamps, tags..."
            className="min-h-[48px] w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-base)] pl-10 pr-4 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-12 text-center">
          <p className="font-display text-2xl font-semibold">
            No matching pieces found
          </p>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Try clearing your search or switching back to all categories.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
