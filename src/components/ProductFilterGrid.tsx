"use client";

import React, { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCcw, SlidersHorizontal, Tag, X } from "lucide-react";
import {
  getProductFilterSlugs,
  type StoreProduct,
  type ThreeWayFilterConfig,
} from "@/lib/cms";
import { getCollectionByTagSlug } from "@/config/collections";
import { ProductCard } from "@/components/ProductCard";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProductFilterGridProps {
  products: StoreProduct[];
  filterConfig: ThreeWayFilterConfig;
  sidebarTitle?: string;
}

function parseParamList(raw: string | null): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function ProductFilterGrid({
  products,
  filterConfig,
  sidebarTitle = "Filters",
}: ProductFilterGridProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeTag = (searchParams.get("tag") || "").trim();
  const selectedSpatial = useMemo(
    () => parseParamList(searchParams.get("spatial")),
    [searchParams]
  );
  const selectedFixture = useMemo(
    () => parseParamList(searchParams.get("fixture")),
    [searchParams]
  );
  const selectedStyle = useMemo(
    () => parseParamList(searchParams.get("style")),
    [searchParams]
  );

  // Resolve display label for active ?tag= (collection seoName -> WC tag name -> slug)
  const activeTagLabel = useMemo(() => {
    if (!activeTag) return "";
    const collection = getCollectionByTagSlug(activeTag);
    if (collection) return collection.seoName;
    const lowered = activeTag.toLowerCase();
    for (const p of products) {
      const match = p.tags.find((t) => t.slug.toLowerCase() === lowered);
      if (match) return match.name;
    }
    return activeTag;
  }, [activeTag, products]);

  function toggleFilter(
    group: "spatial" | "fixture" | "style",
    slug: string
  ) {
    const next = new URLSearchParams(searchParams.toString());
    const current = parseParamList(next.get(group));
    const updated = current.includes(slug)
      ? current.filter((s) => s !== slug)
      : [...current, slug];

    if (updated.length > 0) {
      next.set(group, updated.join(","));
    } else {
      next.delete(group);
    }

    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function clearTagFilter() {
    const next = new URLSearchParams(searchParams.toString());
    next.delete("tag");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function clearAllFilters() {
    router.replace(pathname, { scroll: false });
  }

  const filteredProducts = useMemo(() => {
    const loweredTag = activeTag.toLowerCase();
    return products.filter((product) => {
      const okTag =
        !loweredTag ||
        product.tags.some((t) => t.slug.toLowerCase() === loweredTag);
      const slugs = getProductFilterSlugs(product, filterConfig);
      const okSpatial =
        selectedSpatial.length === 0 ||
        selectedSpatial.some((s) => slugs.spatial.includes(s));
      const okFixture =
        selectedFixture.length === 0 ||
        selectedFixture.some((s) => slugs.fixture.includes(s));
      const okStyle =
        selectedStyle.length === 0 ||
        selectedStyle.some((s) => slugs.style.includes(s));
      return okTag && okSpatial && okFixture && okStyle;
    });
  }, [
    products,
    filterConfig,
    activeTag,
    selectedSpatial,
    selectedFixture,
    selectedStyle,
  ]);

  const activeCount =
    (activeTag ? 1 : 0) +
    selectedSpatial.length +
    selectedFixture.length +
    selectedStyle.length;

  const groups: Array<{
    key: "spatial" | "fixture" | "style";
    label: string;
    selected: string[];
    options: ThreeWayFilterConfig["spatial"]["options"];
    source: "attribute" | "fallback";
  }> = [
    {
      key: "spatial",
      label: "Spatial",
      selected: selectedSpatial,
      options: filterConfig.spatial.options,
      source: filterConfig.spatial.source,
    },
    {
      key: "fixture",
      label: "Fixture",
      selected: selectedFixture,
      options: filterConfig.fixture.options,
      source: filterConfig.fixture.source,
    },
    {
      key: "style",
      label: "Style / Theme",
      selected: selectedStyle,
      options: filterConfig.style.options,
      source: filterConfig.style.source,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left 3-Way Filter Panel */}
      <aside className="lg:col-span-3">
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 shadow-sm lg:sticky lg:top-24">
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-[var(--color-primary)]" />
              <h2 className="font-display text-xl font-semibold text-[var(--color-text)]">
                {sidebarTitle}
              </h2>
              {activeCount > 0 && (
                <Badge variant="default" className="px-2 py-0.5 text-[11px]">
                  {activeCount}
                </Badge>
              )}
            </div>
            {activeCount > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)] hover:underline"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>

          <Accordion
            type="multiple"
            defaultValue={["spatial", "fixture", "style"]}
            className="w-full"
          >
            {groups.map((group) => (
              <AccordionItem key={group.key} value={group.key}>
                <AccordionTrigger>
                  <span className="flex items-center gap-2">
                    <span>{group.label}</span>
                    {group.selected.length > 0 && (
                      <span className="rounded-full bg-[var(--color-surface)] px-2 py-0.5 text-xs font-semibold text-[var(--color-primary)]">
                        {group.selected.length}
                      </span>
                    )}
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  {group.options.length === 0 ? (
                    <p className="text-xs text-[var(--color-muted)]">
                      No options available yet.
                    </p>
                  ) : (
                    <ul className="space-y-2.5">
                      {group.options.map((option) => {
                        const checked = group.selected.includes(option.slug);
                        const checkboxId = `filter-${group.key}-${option.slug}`;
                        return (
                          <li key={option.slug}>
                            <label
                              htmlFor={checkboxId}
                              className="flex cursor-pointer items-center justify-between gap-2 rounded-md py-1 text-sm text-[var(--color-text)] hover:text-[var(--color-primary)]"
                            >
                              <span className="flex items-center gap-2.5">
                                <Checkbox
                                  id={checkboxId}
                                  checked={checked}
                                  onCheckedChange={() =>
                                    toggleFilter(group.key, option.slug)
                                  }
                                />
                                <span>{option.name}</span>
                              </span>
                              <span className="text-xs text-[var(--color-muted)]">
                                ({option.count})
                              </span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </aside>

      {/* Right Responsive Product Grid */}
      <div className="lg:col-span-9">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="text-sm font-medium text-[var(--color-muted)]">
              Showing{" "}
              <span className="font-semibold text-[var(--color-text)]">
                {filteredProducts.length}
              </span>{" "}
              of {products.length} piece{products.length === 1 ? "" : "s"}
            </p>

            {activeTag && (
              <button
                type="button"
                onClick={clearTagFilter}
                aria-label={`Remove tag filter ${activeTagLabel}`}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[var(--color-primary)] bg-[var(--color-primary)] px-3.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
              >
                <Tag className="h-3.5 w-3.5" />
                <span>{activeTagLabel}</span>
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {activeCount > 0 && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={clearAllFilters}
            >
              Clear Filters ({activeCount})
            </Button>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-12 text-center">
            <p className="font-display text-2xl font-semibold text-[var(--color-text)]">
              No fixtures match those filters
            </p>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Try clearing the active tag or one of your filter selections to
              explore more handcrafted pieces.
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={clearAllFilters}
              className="mt-5"
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
