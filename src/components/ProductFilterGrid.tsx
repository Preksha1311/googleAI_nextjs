"use client";

import React, { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  SlidersHorizontal,
  Tag,
  X,
} from "lucide-react";
import {
  extractProductAttributeSlugs,
  type CategoryTreeNode,
  type ProductFilterConfig,
  type StoreProduct,
} from "@/lib/cms";
import { getCollectionByTagSlug } from "@/config/collections";
import { cn } from "@/lib/utils";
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
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface ProductFilterGridProps {
  products: StoreProduct[];
  filterConfig: ProductFilterConfig;
  sidebarTitle?: string;
}

type FilterParamKey = "category" | "subcategory" | "material" | "finish";

function parseParamList(raw: string | null): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

function flattenCategoryTree(
  nodes: CategoryTreeNode[]
): Map<string, CategoryTreeNode> {
  const map = new Map<string, CategoryTreeNode>();
  const visit = (node: CategoryTreeNode) => {
    map.set(node.slug.toLowerCase(), node);
    for (const child of node.children) {
      visit(child);
    }
  };
  for (const node of nodes) {
    visit(node);
  }
  return map;
}

export function ProductFilterGrid({
  products,
  filterConfig,
  sidebarTitle = "Filters",
}: ProductFilterGridProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [expandedParents, setExpandedParents] = useState<Record<string, boolean>>(
    () => {
      const init: Record<string, boolean> = {};
      for (const cat of filterConfig.categories) {
        init[cat.slug.toLowerCase()] = true;
      }
      return init;
    }
  );

  const activeTag = (searchParams.get("tag") || "").trim();
  const selectedCategories = useMemo(
    () => parseParamList(searchParams.get("category")),
    [searchParams]
  );
  const selectedSubcategories = useMemo(
    () => parseParamList(searchParams.get("subcategory")),
    [searchParams]
  );
  const selectedMaterials = useMemo(
    () => parseParamList(searchParams.get("material")),
    [searchParams]
  );
  const selectedFinishes = useMemo(
    () => parseParamList(searchParams.get("finish")),
    [searchParams]
  );

  const categoryBySlug = useMemo(
    () => flattenCategoryTree(filterConfig.categories),
    [filterConfig.categories]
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

  function toggleFilter(param: FilterParamKey, slug: string) {
    const normalized = slug.toLowerCase();
    const next = new URLSearchParams(searchParams.toString());
    const current = parseParamList(next.get(param));
    const updated = current.includes(normalized)
      ? current.filter((s) => s !== normalized)
      : [...current, normalized];

    if (updated.length > 0) {
      next.set(param, updated.join(","));
    } else {
      next.delete(param);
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

  function toggleParentExpand(slug: string) {
    const key = slug.toLowerCase();
    setExpandedParents((prev) => ({ ...prev, [key]: !(prev[key] ?? true) }));
  }

  // Filter products defensively across Tag, Category -> Subcategory, Material, Finish
  const filteredProducts = useMemo(() => {
    const loweredTag = activeTag.toLowerCase();
    const hasCategoryFilter =
      selectedCategories.length > 0 || selectedSubcategories.length > 0;

    // Build effective allowed category slugs:
    // - Selected subcategory narrows directly to that subcategory (and any deeper children).
    // - Selected parent category matches itself + descendants UNLESS one of its
    //   descendants is explicitly selected in selectedSubcategories.
    const allowedCategorySlugs = new Set<string>();
    if (hasCategoryFilter) {
      for (const subSlug of selectedSubcategories) {
        const subNode = categoryBySlug.get(subSlug);
        if (subNode) {
          for (const s of subNode.descendantSlugs) allowedCategorySlugs.add(s);
        } else {
          allowedCategorySlugs.add(subSlug);
        }
      }

      for (const parentSlug of selectedCategories) {
        const parentNode = categoryBySlug.get(parentSlug);
        if (!parentNode) {
          allowedCategorySlugs.add(parentSlug);
          continue;
        }
        const hasSelectedChild = selectedSubcategories.some(
          (sub) =>
            sub !== parentSlug && parentNode.descendantSlugs.includes(sub)
        );
        if (!hasSelectedChild) {
          for (const s of parentNode.descendantSlugs) {
            allowedCategorySlugs.add(s);
          }
        }
      }
    }

    return products.filter((product) => {
      const okTag =
        !loweredTag ||
        product.tags.some((t) => t.slug.toLowerCase() === loweredTag);

      const productCatSlugs = (product.categories || []).map((c) =>
        c.slug.toLowerCase()
      );
      const okCategory =
        !hasCategoryFilter ||
        productCatSlugs.some((slug) => allowedCategorySlugs.has(slug));

      const productMaterials =
        selectedMaterials.length > 0
          ? extractProductAttributeSlugs(product, "material")
          : [];
      const okMaterial =
        selectedMaterials.length === 0 ||
        selectedMaterials.some((m) => productMaterials.includes(m));

      const productFinishes =
        selectedFinishes.length > 0
          ? extractProductAttributeSlugs(product, "finish")
          : [];
      const okFinish =
        selectedFinishes.length === 0 ||
        selectedFinishes.some((f) => productFinishes.includes(f));

      return okTag && okCategory && okMaterial && okFinish;
    });
  }, [
    products,
    activeTag,
    selectedCategories,
    selectedSubcategories,
    selectedMaterials,
    selectedFinishes,
    categoryBySlug,
  ]);

  const categoryActiveCount =
    selectedCategories.length + selectedSubcategories.length;
  const activeCount =
    (activeTag ? 1 : 0) +
    categoryActiveCount +
    selectedMaterials.length +
    selectedFinishes.length;

  // Build removable active filter chips above the product grid
  const activeChips = useMemo(() => {
    const chips: Array<{
      key: string;
      groupLabel: string;
      label: string;
      onRemove: () => void;
    }> = [];

    for (const slug of selectedCategories) {
      const node = categoryBySlug.get(slug);
      chips.push({
        key: `cat-${slug}`,
        groupLabel: "Category",
        label: node?.name || slug,
        onRemove: () => toggleFilter("category", slug),
      });
    }

    for (const slug of selectedSubcategories) {
      const node = categoryBySlug.get(slug);
      chips.push({
        key: `sub-${slug}`,
        groupLabel: "Subcategory",
        label: node?.name || slug,
        onRemove: () => toggleFilter("subcategory", slug),
      });
    }

    for (const slug of selectedMaterials) {
      const opt = filterConfig.materials.find((m) => m.slug === slug);
      chips.push({
        key: `mat-${slug}`,
        groupLabel: "Material",
        label: opt?.name || slug,
        onRemove: () => toggleFilter("material", slug),
      });
    }

    for (const slug of selectedFinishes) {
      const opt = filterConfig.finishes.find((f) => f.slug === slug);
      chips.push({
        key: `fin-${slug}`,
        groupLabel: "Finish",
        label: opt?.name || slug,
        onRemove: () => toggleFilter("finish", slug),
      });
    }

    return chips;
  }, [
    selectedCategories,
    selectedSubcategories,
    selectedMaterials,
    selectedFinishes,
    categoryBySlug,
    filterConfig.materials,
    filterConfig.finishes,
  ]);

  const renderCategoryNodes = (
    nodes: CategoryTreeNode[],
    idPrefix: string,
    depth = 0
  ) => (
    <ul className={cn("space-y-1.5", depth > 0 && "ml-5 border-l border-border pl-3 pt-1")}>
      {nodes.map((node) => {
        const slugLower = node.slug.toLowerCase();
        const isParentLevel = depth === 0;
        const paramKey: FilterParamKey = isParentLevel
          ? "category"
          : "subcategory";
        const checked = isParentLevel
          ? selectedCategories.includes(slugLower)
          : selectedSubcategories.includes(slugLower);
        const hasChildren = node.children.length > 0;
        const isExpanded = expandedParents[slugLower] ?? true;
        const checkboxId = `${idPrefix}-${paramKey}-${slugLower}`;

        return (
          <li key={node.id}>
            <div className="flex items-center justify-between gap-1 rounded-md px-1 py-1 transition-colors hover:bg-muted/70">
              <div className="flex min-w-0 flex-1 items-center gap-2">
                {hasChildren && (
                  <button
                    type="button"
                    onClick={() => toggleParentExpand(slugLower)}
                    aria-label={
                      isExpanded
                        ? `Collapse ${node.name} subcategories`
                        : `Expand ${node.name} subcategories`
                    }
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    {isExpanded ? (
                      <ChevronDown className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5" />
                    )}
                  </button>
                )}
                <label
                  htmlFor={checkboxId}
                  className="flex min-h-[30px] flex-1 cursor-pointer items-center gap-2.5 text-sm text-foreground"
                >
                  <Checkbox
                    id={checkboxId}
                    checked={checked}
                    onCheckedChange={() => toggleFilter(paramKey, slugLower)}
                  />
                  <span className={cn("truncate", isParentLevel && "font-medium")}>
                    {node.name}
                  </span>
                </label>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">
                ({node.count})
              </span>
            </div>

            {hasChildren && isExpanded && renderCategoryNodes(node.children, idPrefix, depth + 1)}
          </li>
        );
      })}
    </ul>
  );

  const renderFilterControls = (idPrefix: string) => (
    <div className="space-y-4">
      {activeTag && (
        <div className="rounded-xl border border-border bg-muted/70 p-3">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Active Collection Tag
          </p>
          <button
            type="button"
            onClick={clearTagFilter}
            aria-label={`Remove tag filter ${activeTagLabel}`}
            className="inline-flex min-h-[34px] max-w-full items-center gap-1.5 rounded-full border border-primary bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground transition-colors hover:bg-[var(--primary-hover)]"
          >
            <Tag className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{activeTagLabel}</span>
            <X className="h-3.5 w-3.5 shrink-0" />
          </button>
        </div>
      )}

      <Accordion
        type="multiple"
        defaultValue={["category", "material", "finish"]}
        className="w-full"
      >
        {/* 1) Category (with nested Subcategories) */}
        <AccordionItem value="category">
          <AccordionTrigger>
            <span className="flex items-center gap-2">
              <span>Category</span>
              {categoryActiveCount > 0 && (
                <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold text-foreground">
                  {categoryActiveCount}
                </span>
              )}
            </span>
          </AccordionTrigger>
          <AccordionContent>
            {filterConfig.categories.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                No categories added in WooCommerce yet.
              </p>
            ) : (
              renderCategoryNodes(filterConfig.categories, idPrefix)
            )}
          </AccordionContent>
        </AccordionItem>

        {/* 2) Material */}
        <AccordionItem value="material">
          <AccordionTrigger>
            <span className="flex items-center gap-2">
              <span>Material</span>
              {selectedMaterials.length > 0 && (
                <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold text-foreground">
                  {selectedMaterials.length}
                </span>
              )}
            </span>
          </AccordionTrigger>
          <AccordionContent>
            {filterConfig.materials.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                No options added in WooCommerce yet.
              </p>
            ) : (
              <ul className="space-y-2">
                {filterConfig.materials.map((option) => {
                  const checked = selectedMaterials.includes(option.slug);
                  const checkboxId = `${idPrefix}-material-${option.slug}`;
                  return (
                    <li key={option.slug}>
                      <label
                        htmlFor={checkboxId}
                        className="flex min-h-[36px] cursor-pointer items-center justify-between gap-2 rounded-md px-1 py-1 text-sm text-foreground transition-colors hover:bg-muted/70"
                      >
                        <span className="flex items-center gap-2.5">
                          <Checkbox
                            id={checkboxId}
                            checked={checked}
                            onCheckedChange={() =>
                              toggleFilter("material", option.slug)
                            }
                          />
                          <span>{option.name}</span>
                        </span>
                        <span className="text-xs text-muted-foreground">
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

        {/* 3) Finish */}
        <AccordionItem value="finish">
          <AccordionTrigger>
            <span className="flex items-center gap-2">
              <span>Finish</span>
              {selectedFinishes.length > 0 && (
                <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold text-foreground">
                  {selectedFinishes.length}
                </span>
              )}
            </span>
          </AccordionTrigger>
          <AccordionContent>
            {filterConfig.finishes.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                No options added in WooCommerce yet.
              </p>
            ) : (
              <ul className="space-y-2">
                {filterConfig.finishes.map((option) => {
                  const checked = selectedFinishes.includes(option.slug);
                  const checkboxId = `${idPrefix}-finish-${option.slug}`;
                  return (
                    <li key={option.slug}>
                      <label
                        htmlFor={checkboxId}
                        className="flex min-h-[36px] cursor-pointer items-center justify-between gap-2 rounded-md px-1 py-1 text-sm text-foreground transition-colors hover:bg-muted/70"
                      >
                        <span className="flex items-center gap-2.5">
                          <Checkbox
                            id={checkboxId}
                            checked={checked}
                            onCheckedChange={() =>
                              toggleFilter("finish", option.slug)
                            }
                          />
                          <span>{option.name}</span>
                        </span>
                        <span className="text-xs text-muted-foreground">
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
      </Accordion>

      {activeCount > 0 && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={clearAllFilters}
          className="w-full"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Clear All ({activeCount})
        </Button>
      )}
    </div>
  );

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
      {/* Desktop (lg+) Collapsible Sidebar Rail / Panel */}
      <aside
        aria-label="Product filters"
        className={cn(
          "hidden shrink-0 transition-[width] duration-300 ease-in-out lg:block",
          collapsed ? "w-[56px]" : "w-[272px]"
        )}
      >
        <div className="sticky top-24">
          {collapsed ? (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-2 shadow-sm">
              <button
                type="button"
                onClick={() => setCollapsed(false)}
                aria-label="Expand filters sidebar"
                title="Expand filters"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-input bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <PanelLeftOpen className="h-4 w-4" />
              </button>
              <div className="flex flex-col items-center gap-1.5 py-1">
                <SlidersHorizontal
                  className="h-4 w-4 text-muted-foreground"
                  aria-hidden="true"
                />
                {activeCount > 0 && (
                  <span
                    aria-label={`${activeCount} active filters`}
                    className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-bold text-primary-foreground"
                  >
                    {activeCount}
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between gap-2 border-b border-border pb-3">
                <div className="flex min-w-0 items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 shrink-0 text-foreground" />
                  <h2 className="truncate font-display text-xl font-semibold text-foreground">
                    {sidebarTitle}
                  </h2>
                  {activeCount > 0 && (
                    <Badge
                      variant="default"
                      className="px-2 py-0.5 text-[11px]"
                    >
                      {activeCount}
                    </Badge>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setCollapsed(true)}
                  aria-label="Collapse filters sidebar"
                  title="Collapse filters"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-input bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <PanelLeftClose className="h-4 w-4" />
                </button>
              </div>

              {renderFilterControls("desktop-filter")}
            </div>
          )}
        </div>
      </aside>

      {/* Right Responsive Product Grid */}
      <div className="min-w-0 flex-1">
        <div className="mb-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Mobile & Tablet (<lg) Slide-out Filter Sheet */}
              <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                <SheetTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="min-h-[44px] gap-2 rounded-xl px-4 lg:hidden"
                  >
                    <SlidersHorizontal className="h-4 w-4" />
                    <span>Filters</span>
                    {activeCount > 0 && (
                      <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1.5 text-xs font-bold text-primary-foreground">
                        {activeCount}
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="left"
                  className="flex w-[320px] max-w-[88vw] flex-col bg-card p-0 text-foreground"
                >
                  <SheetHeader className="border-b border-border bg-card">
                    <SheetTitle className="flex items-center gap-2 text-foreground">
                      <SlidersHorizontal className="h-4 w-4" />
                      {sidebarTitle}
                    </SheetTitle>
                    <SheetDescription className="text-muted-foreground">
                      Filter by Category, Material, and Finish.
                    </SheetDescription>
                  </SheetHeader>

                  <div className="flex-1 overflow-y-auto px-5 py-4">
                    {renderFilterControls("mobile-filter")}
                  </div>

                  <SheetFooter className="border-t border-border bg-muted">
                    <Button
                      type="button"
                      size="default"
                      className="w-full"
                      onClick={() => setMobileFiltersOpen(false)}
                    >
                      Show {filteredProducts.length} Piece
                      {filteredProducts.length === 1 ? "" : "s"}
                    </Button>
                  </SheetFooter>
                </SheetContent>
              </Sheet>

              {/* Desktop Expand Pill when Sidebar is Collapsed */}
              {collapsed && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setCollapsed(false)}
                  className="hidden min-h-[40px] gap-2 rounded-xl lg:inline-flex"
                >
                  <PanelLeftOpen className="h-4 w-4" />
                  <span>Show Filters</span>
                  {activeCount > 0 && (
                    <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1.5 text-xs font-bold text-primary-foreground">
                      {activeCount}
                    </span>
                  )}
                </Button>
              )}

              <p className="text-sm font-medium text-muted-foreground">
                Showing{" "}
                <span className="font-semibold text-foreground">
                  {filteredProducts.length}
                </span>{" "}
                of {products.length} piece{products.length === 1 ? "" : "s"}
              </p>
            </div>

            {activeCount > 0 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={clearAllFilters}
              >
                Clear all ({activeCount})
              </Button>
            )}
          </div>

          {/* Active removable filter chips */}
          {(activeTag || activeChips.length > 0) && (
            <div className="flex flex-wrap items-center gap-2">
              {activeTag && (
                <button
                  type="button"
                  onClick={clearTagFilter}
                  aria-label={`Remove tag filter ${activeTagLabel}`}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-primary bg-primary px-3.5 py-1 text-xs font-semibold text-primary-foreground transition-colors hover:bg-[var(--primary-hover)]"
                >
                  <Tag className="h-3.5 w-3.5" />
                  <span>{activeTagLabel}</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.onRemove}
                  aria-label={`Remove ${chip.groupLabel} filter ${chip.label}`}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground transition-colors hover:bg-accent"
                >
                  <span className="text-muted-foreground">
                    {chip.groupLabel}:
                  </span>
                  <span>{chip.label}</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-border bg-muted p-12 text-center">
            <p className="font-display text-2xl font-semibold text-foreground">
              No fixtures match those filters
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Try clearing an active filter or collection tag to explore more
              handcrafted pieces.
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
          <div
            className={cn(
              "grid grid-cols-1 gap-6 sm:grid-cols-2",
              collapsed ? "lg:grid-cols-3 xl:grid-cols-4" : "xl:grid-cols-3"
            )}
          >
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
