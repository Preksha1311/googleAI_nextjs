"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Compass, Layers, Sparkles } from "lucide-react";
import type { HeaderMenuData } from "@/lib/header-data";
import { COLLECTIONS } from "@/config/collections";
import { MANUFACTURING_STORIES } from "@/config/stories";

export type MegaMenuTab = "products" | "collections" | "stories";

interface HeaderMegaMenuProps {
  activeTab: MegaMenuTab | null;
  menuData: HeaderMenuData;
  onClose: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const PANEL_WIDTHS: Record<MegaMenuTab, number> = {
  products: 760,
  collections: 720,
  stories: 580,
};

export function HeaderMegaMenu({
  activeTab,
  menuData,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: HeaderMegaMenuProps) {
  const prefersReducedMotion = useReducedMotion();
  const workshopPreviewImage = MANUFACTURING_STORIES.find((s) => s.image)?.image;

  return (
    <AnimatePresence>
      {activeTab && (
        <div
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          className="pointer-events-none absolute inset-x-0 top-full z-50 hidden justify-center pt-2 lg:flex"
        >
          <motion.div
            id={`mega-panel-${activeTab}`}
            role="region"
            aria-label={`${activeTab} navigation menu`}
            layout={!prefersReducedMotion}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -8, scale: 0.985 }
            }
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              width: PANEL_WIDTHS[activeTab],
            }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -6, scale: 0.985 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.12 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-auto max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-[#CFD4DC] bg-[#FFFFFF] text-[#16181D] shadow-2xl dark:border-[#343841] dark:bg-[#1C1E22] dark:text-[#F0F2F5]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {activeTab === "products" && (
                <motion.div
                  key="products"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14 }}
                  className="grid grid-cols-12 gap-6 p-6"
                >
                  {/* Main Columns: Live WooCommerce Categories -> Subcategories */}
                  <div className="col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4E5561] dark:text-[#A8AFB9]">
                          Shop by Category
                        </span>
                        <Link
                          href="/products"
                          onClick={onClose}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#16181D] hover:underline dark:text-[#F0F2F5]"
                        >
                          All Products
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>

                      {menuData.categories.length === 0 ? (
                        <p className="py-4 text-sm text-[#4E5561] dark:text-[#A8AFB9]">
                          Explore our live lighting catalog in All Products.
                        </p>
                      ) : (
                        <div className="grid max-h-[300px] grid-cols-2 gap-x-6 gap-y-4 overflow-y-auto pr-1">
                          {menuData.categories.map((cat) => (
                            <div key={cat.slug} className="space-y-1.5">
                              <Link
                                href={`/products?category=${encodeURIComponent(cat.slug)}`}
                                onClick={onClose}
                                className="group flex items-center justify-between rounded-lg px-2 py-1.5 text-sm font-semibold text-[#16181D] transition-colors hover:bg-muted dark:text-[#F0F2F5]"
                              >
                                <span className="truncate">{cat.name}</span>
                                <span className="text-xs font-normal text-[#4E5561] dark:text-[#A8AFB9]">
                                  ({cat.count})
                                </span>
                              </Link>

                              {cat.children.length > 0 && (
                                <ul className="space-y-1 border-l border-border pl-3 ml-2">
                                  {cat.children.map((sub) => (
                                    <li key={sub.slug}>
                                      <Link
                                        href={`/products?category=${encodeURIComponent(
                                          cat.slug
                                        )}&subcategory=${encodeURIComponent(sub.slug)}`}
                                        onClick={onClose}
                                        className="block rounded-md px-2 py-1 text-xs text-[#4E5561] transition-colors hover:bg-muted hover:text-[#16181D] dark:text-[#A8AFB9] dark:hover:text-[#F0F2F5]"
                                      >
                                        {sub.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-border pt-3 text-xs text-[#4E5561] dark:text-[#A8AFB9]">
                      <span>Filter by Category, Material &amp; Finish</span>
                      <Link
                        href="/products"
                        onClick={onClose}
                        className="font-semibold text-[#16181D] hover:underline dark:text-[#F0F2F5]"
                      >
                        Browse Catalog &rarr;
                      </Link>
                    </div>
                  </div>

                  {/* Right Featured Card: Real WooCommerce Product (ZERO Add to Board) */}
                  <div className="col-span-5">
                    {menuData.featuredProduct ? (
                      <Link
                        href={`/products/${menuData.featuredProduct.slug}`}
                        onClick={onClose}
                        className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-muted/40 transition-colors hover:bg-muted"
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                          <img
                            src={menuData.featuredProduct.image}
                            alt={menuData.featuredProduct.imageAlt}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0F1012]/70 to-transparent"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between p-4">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4E5561] dark:text-[#A8AFB9]">
                              {menuData.featuredProduct.eyebrow}
                            </p>
                            <p className="mt-0.5 truncate font-display text-xl font-semibold text-[#16181D] dark:text-[#F0F2F5]">
                              {menuData.featuredProduct.title}
                            </p>
                          </div>
                          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#16181D] dark:text-[#F0F2F5]">
                            View Spec
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </Link>
                    ) : (
                      <Link
                        href="/products"
                        onClick={onClose}
                        className="flex h-full flex-col justify-between rounded-xl border border-border bg-muted/40 p-5 hover:bg-muted"
                      >
                        <Layers className="h-5 w-5 text-[#4E5561] dark:text-[#A8AFB9]" />
                        <div>
                          <p className="font-display text-xl font-semibold">
                            Full Lighting Catalog
                          </p>
                          <p className="mt-1 text-xs text-[#4E5561] dark:text-[#A8AFB9]">
                            Browse handcrafted fixtures synced live from our
                            Jaipur catalog.
                          </p>
                        </div>
                      </Link>
                    )}
                  </div>
                </motion.div>
              )}

              {activeTab === "collections" && (
                <motion.div
                  key="collections"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14 }}
                  className="grid grid-cols-12 gap-6 p-6"
                >
                  {/* Left: Curated Collections from src/config/collections.ts */}
                  <div className="col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4E5561] dark:text-[#A8AFB9]">
                          Curated Collections
                        </span>
                        <Link
                          href="/collections"
                          onClick={onClose}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#16181D] hover:underline dark:text-[#F0F2F5]"
                        >
                          View All Collections
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>

                      <div className="space-y-2">
                        {COLLECTIONS.map((col) => (
                          <Link
                            key={col.tagSlug}
                            href={`/products?tag=${encodeURIComponent(col.tagSlug)}`}
                            onClick={onClose}
                            className="group block rounded-xl border border-transparent p-3 transition-colors hover:border-border hover:bg-muted/60"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <p className="font-display text-lg font-semibold text-[#16181D] dark:text-[#F0F2F5]">
                                {col.seoName}
                              </p>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#4E5561] transition-transform group-hover:translate-x-0.5 dark:text-[#A8AFB9]" />
                            </div>
                            <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#4E5561] dark:text-[#A8AFB9]">
                              {col.seoDescription}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Featured Card: Custom Sizing & Finishes */}
                  <div className="col-span-5">
                    <Link
                      href="/contact-us?type=custom"
                      onClick={onClose}
                      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-muted/40 transition-colors hover:bg-muted"
                    >
                      {menuData.bespokeFeaturedImage && (
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                          <img
                            src={menuData.bespokeFeaturedImage}
                            alt="Bespoke custom sizing and finishes by Parashar Lighting"
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0F1012]/70 to-transparent"
                          />
                        </div>
                      )}
                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4E5561] dark:text-[#A8AFB9]">
                            Bespoke Studio
                          </p>
                          <p className="mt-0.5 font-display text-xl font-semibold text-[#16181D] dark:text-[#F0F2F5]">
                            Custom Sizing &amp; Finishes
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#4E5561] dark:text-[#A8AFB9]">
                            Tailor dimensions, drop length, glass tints, and
                            patinas to your project brief.
                          </p>
                        </div>
                        <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#16181D] dark:text-[#F0F2F5]">
                          Start Custom Request
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </Link>
                  </div>
                </motion.div>
              )}

              {activeTab === "stories" && (
                <motion.div
                  key="stories"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14 }}
                  className="grid grid-cols-12 gap-5 p-6"
                >
                  {/* Left: Compact Studio & Stories Links */}
                  <div className="col-span-7 space-y-1.5">
                    <p className="mb-3 border-b border-border pb-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4E5561] dark:text-[#A8AFB9]">
                      Craft &amp; Studio
                    </p>
                    <Link
                      href="/stories"
                      onClick={onClose}
                      className="group block rounded-xl p-2.5 transition-colors hover:bg-muted"
                    >
                      <p className="text-sm font-semibold text-[#16181D] dark:text-[#F0F2F5]">
                        Inside the Workshop: Manufacturing &amp; Customisation
                      </p>
                      <p className="mt-0.5 text-xs text-[#4E5561] dark:text-[#A8AFB9]">
                        6-stage chronicle from spatial brief to Jaipur crating.
                      </p>
                    </Link>
                    <Link
                      href="/about-us"
                      onClick={onClose}
                      className="group block rounded-xl p-2.5 transition-colors hover:bg-muted"
                    >
                      <p className="text-sm font-semibold text-[#16181D] dark:text-[#F0F2F5]">
                        About Parashar Lighting
                      </p>
                      <p className="mt-0.5 text-xs text-[#4E5561] dark:text-[#A8AFB9]">
                        Our Jaipur atelier, capabilities, and hospitality
                        roster.
                      </p>
                    </Link>
                    <Link
                      href="/contact-us"
                      onClick={onClose}
                      className="group block rounded-xl p-2.5 transition-colors hover:bg-muted"
                    >
                      <p className="text-sm font-semibold text-[#16181D] dark:text-[#F0F2F5]">
                        Showroom &amp; Inquiries
                      </p>
                      <p className="mt-0.5 text-xs text-[#4E5561] dark:text-[#A8AFB9]">
                        Jaipur showroom directions, WhatsApp Business &amp;
                        email.
                      </p>
                    </Link>
                  </div>

                  {/* Right Featured Card: Jaipur Workshop Frame */}
                  <div className="col-span-5">
                    <Link
                      href="/stories"
                      onClick={onClose}
                      className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-muted/50 p-4 transition-colors hover:bg-muted"
                    >
                      {workshopPreviewImage ? (
                        <div className="mb-3 aspect-[4/3] w-full overflow-hidden rounded-lg bg-muted">
                          <img
                            src={workshopPreviewImage}
                            alt="Parashar Lighting Jaipur workshop craft"
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground">
                          <Sparkles className="h-4 w-4" aria-hidden="true" />
                        </div>
                      )}
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4E5561] dark:text-[#A8AFB9]">
                          Jaipur Atelier
                        </p>
                        <p className="mt-0.5 font-display text-xl font-semibold text-[#16181D] dark:text-[#F0F2F5]">
                          Made-to-Order Craft
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#4E5561] dark:text-[#A8AFB9]">
                          Metalwork, glass, stone, inlay, cloth shades, and
                          custom wooden furniture under one roof.
                        </p>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#16181D] dark:text-[#F0F2F5]">
                        <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                        Explore Stories
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
