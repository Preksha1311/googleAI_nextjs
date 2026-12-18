"use client";

import React, { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import {
  getProductFilterSlugs,
  type StoreProduct,
  type ThreeWayFilterConfig,
} from "@/lib/cms";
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

  function clearAllFilters() {
    router.replace(pathname, { scroll: false });
  }

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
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
      return okSpatial && okFixture && okStyle;
    });
  }, [
    products,
    filterConfig,
    selectedSpatial,
    selectedFixture,
    selectedStyle,
  ]);

  const activeCount =
    selectedSpatial.length + selectedFixture.length + selectedStyle.length;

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
          <p className="text-sm font-medium text-[var(--color-muted)]">
            Showing{" "}
            <span className="font-semibold text-[var(--color-text)]">
              {filteredProducts.length}
            </span>{" "}
            of {products.length} piece{products.length === 1 ? "" : "s"}
          </p>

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
              Try clearing one or more filter selections to see more handcrafted
              pieces.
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
