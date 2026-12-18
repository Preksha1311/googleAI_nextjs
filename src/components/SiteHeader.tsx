"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  ClipboardList,
  Menu,
  MessageCircle,
} from "lucide-react";
import { useBoardStore } from "@/store/board";
import { cn } from "@/lib/utils";
import { COLLECTIONS } from "@/config/collections";
import type { HeaderMenuData } from "@/lib/header-data";
import {
  INSTAGRAM_URL,
  buildGeneralWhatsAppUrl,
} from "@/lib/whatsapp";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  HeaderMegaMenu,
  type MegaMenuTab,
} from "@/components/header/HeaderMegaMenu";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const EMPTY_MENU_DATA: HeaderMenuData = {
  categories: [],
  featuredProduct: null,
  bespokeFeaturedImage: null,
};

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function SiteHeader({
  menuData = EMPTY_MENU_DATA,
}: {
  menuData?: HeaderMenuData;
}) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMegaTab, setOpenMegaTab] = useState<MegaMenuTab | null>(null);

  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Record<MegaMenuTab, HTMLButtonElement | null>>({
    products: null,
    collections: null,
    stories: null,
  });

  const items = useBoardStore((s) => s.items);
  const openBoard = useBoardStore((s) => s.openBoard);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMegaTab(null);
  }, [pathname]);

  const clearTimers = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  // Escape closes mega menu and returns focus to the active trigger
  useEffect(() => {
    if (!openMegaTab) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const lastTab = openMegaTab;
        clearTimers();
        setOpenMegaTab(null);
        triggerRefs.current[lastTab]?.focus();
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node | null)
      ) {
        clearTimers();
        setOpenMegaTab(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [openMegaTab, clearTimers]);

  const scheduleOpen = (tab: MegaMenuTab) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (openMegaTab !== null) {
      // Already open: morph smoothly without delay
      setOpenMegaTab(tab);
      return;
    }
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
    }
    // 135ms hover-open intent delay so stray sweeps toward hero don't flicker
    openTimerRef.current = window.setTimeout(() => {
      setOpenMegaTab(tab);
      openTimerRef.current = null;
    }, 135);
  };

  const scheduleClose = () => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMegaTab(null);
      closeTimerRef.current = null;
    }, 180);
  };

  const handlePanelMouseEnter = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const toggleMegaTab = (tab: MegaMenuTab) => {
    clearTimers();
    setOpenMegaTab((prev) => (prev === tab ? null : tab));
  };

  const totalCount = mounted
    ? items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  const whatsappHref = buildGeneralWhatsAppUrl();

  const renderMegaTrigger = (
    tab: MegaMenuTab,
    label: string,
    activeRoute: boolean
  ) => {
    const isOpen = openMegaTab === tab;
    return (
      <button
        ref={(el) => {
          triggerRefs.current[tab] = el;
        }}
        type="button"
        aria-expanded={isOpen}
        aria-controls={`mega-panel-${tab}`}
        onMouseEnter={() => scheduleOpen(tab)}
        onMouseLeave={scheduleClose}
        onClick={() => toggleMegaTab(tab)}
        className={cn(
          "inline-flex min-h-[40px] items-center gap-1 whitespace-nowrap rounded-md px-1.5 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          (activeRoute || isOpen) &&
            "font-semibold underline decoration-2 underline-offset-8"
        )}
      >
        <span>{label}</span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 text-muted-foreground transition-transform duration-200",
            isOpen && "rotate-180 text-foreground"
          )}
          aria-hidden="true"
        />
      </button>
    );
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-[#C5CBD4] bg-[#FFFFFF] dark:border-[#343841] dark:bg-[#181A1E]"
    >
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6">
        <Link
          href="/"
          className="flex min-h-[40px] min-w-0 shrink-0 items-center gap-2 text-foreground"
        >
          <img
            src="/logo-mark.svg"
            alt=""
            className="h-8 w-8 shrink-0 rounded-lg border border-border"
          />
          <span className="whitespace-nowrap font-display text-lg font-bold tracking-tight text-foreground sm:text-2xl">
            Parashar Lighting
          </span>
        </Link>

        {/* Desktop navigation: Home | Products | Collections | Projects | Stories */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-4 lg:flex xl:gap-6"
        >
          <Link
            href="/"
            onMouseEnter={scheduleClose}
            className={cn(
              "inline-flex min-h-[40px] items-center whitespace-nowrap rounded-md px-1.5 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              pathname === "/" &&
                "font-semibold underline decoration-2 underline-offset-8"
            )}
          >
            Home
          </Link>

          {renderMegaTrigger(
            "products",
            "Products",
            pathname.startsWith("/products")
          )}

          {renderMegaTrigger(
            "collections",
            "Collections",
            pathname.startsWith("/collections")
          )}

          <a
            href="/projects"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={scheduleClose}
            className={cn(
              "inline-flex min-h-[40px] items-center gap-1 whitespace-nowrap rounded-md px-1.5 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              pathname.startsWith("/projects") &&
                "font-semibold underline decoration-2 underline-offset-8"
            )}
          >
            Projects
            <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
          </a>

          {renderMegaTrigger(
            "stories",
            "Stories",
            pathname.startsWith("/stories") ||
              pathname.startsWith("/about-us") ||
              pathname.startsWith("/contact-us")
          )}
        </nav>

        {/* ThemeToggle + Board trigger + Mobile Sheet trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />

          <button
            type="button"
            onClick={openBoard}
            aria-label={`Open Inquiry Board (${totalCount} items)`}
            className="relative inline-flex h-10 min-w-[40px] items-center gap-1.5 rounded-full border border-input bg-card px-3 text-foreground transition-colors hover:bg-muted active:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-2 sm:px-3.5"
          >
            <ClipboardList className="h-4 w-4 shrink-0 text-foreground" />
            <span className="hidden whitespace-nowrap text-sm font-semibold text-foreground sm:inline">
              Board
            </span>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1.5 text-xs font-bold text-primary-foreground">
              {totalCount}
            </span>
          </button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-input bg-card text-foreground transition-colors hover:bg-muted active:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
              >
                <Menu className="h-5 w-5 text-foreground" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="flex w-[320px] max-w-[88vw] flex-col bg-card p-0 text-foreground"
            >
              <SheetHeader className="border-b border-border bg-card">
                <SheetTitle className="flex items-center gap-2 text-foreground">
                  <img
                    src="/logo-mark.svg"
                    alt=""
                    className="h-7 w-7 rounded-md border border-border"
                  />
                  Parashar Lighting
                </SheetTitle>
                <SheetDescription className="text-muted-foreground">
                  Explore lighting collections, products, projects, and stories.
                </SheetDescription>
              </SheetHeader>

              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 py-3">
                <ul className="divide-y divide-border">
                  <li className="py-1">
                    <Link
                      href="/"
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex min-h-[44px] items-center rounded-lg px-3.5 text-base font-medium text-foreground transition-colors",
                        pathname === "/"
                          ? "border-l-4 border-primary bg-secondary font-semibold"
                          : "hover:bg-muted"
                      )}
                    >
                      Home
                    </Link>
                  </li>

                  {/* Expandable Products Accordion (Categories -> Subcategories) */}
                  <li className="py-1">
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="mobile-products" className="border-b-0">
                        <AccordionTrigger className="min-h-[44px] rounded-lg px-3.5 py-2 text-base font-medium text-foreground hover:bg-muted hover:no-underline">
                          Products
                        </AccordionTrigger>
                        <AccordionContent className="pb-2 pl-4 pr-2 pt-1">
                          <ul className="space-y-1 border-l border-border pl-3">
                            <li>
                              <Link
                                href="/products"
                                onClick={() => setMobileOpen(false)}
                                className="flex min-h-[38px] items-center rounded-md px-2 text-sm font-semibold text-foreground hover:bg-muted"
                              >
                                All Products
                              </Link>
                            </li>
                            {menuData.categories.map((cat) => (
                              <li key={cat.slug} className="space-y-1">
                                <Link
                                  href={`/products?category=${encodeURIComponent(cat.slug)}`}
                                  onClick={() => setMobileOpen(false)}
                                  className="flex min-h-[36px] items-center justify-between rounded-md px-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                                >
                                  <span>{cat.name}</span>
                                  <span className="text-xs">({cat.count})</span>
                                </Link>
                                {cat.children.length > 0 && (
                                  <ul className="space-y-0.5 pl-3">
                                    {cat.children.map((sub) => (
                                      <li key={sub.slug}>
                                        <Link
                                          href={`/products?category=${encodeURIComponent(
                                            cat.slug
                                          )}&subcategory=${encodeURIComponent(sub.slug)}`}
                                          onClick={() => setMobileOpen(false)}
                                          className="flex min-h-[34px] items-center rounded-md px-2 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
                                        >
                                          {sub.name}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </li>

                  {/* Expandable Collections Accordion (from src/config/collections.ts) */}
                  <li className="py-1">
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem
                        value="mobile-collections"
                        className="border-b-0"
                      >
                        <AccordionTrigger className="min-h-[44px] rounded-lg px-3.5 py-2 text-base font-medium text-foreground hover:bg-muted hover:no-underline">
                          Collections
                        </AccordionTrigger>
                        <AccordionContent className="pb-2 pl-4 pr-2 pt-1">
                          <ul className="space-y-1 border-l border-border pl-3">
                            <li>
                              <Link
                                href="/collections"
                                onClick={() => setMobileOpen(false)}
                                className="flex min-h-[38px] items-center rounded-md px-2 text-sm font-semibold text-foreground hover:bg-muted"
                              >
                                View All Collections
                              </Link>
                            </li>
                            {COLLECTIONS.map((col) => (
                              <li key={col.tagSlug}>
                                <Link
                                  href={`/products?tag=${encodeURIComponent(col.tagSlug)}`}
                                  onClick={() => setMobileOpen(false)}
                                  className="flex min-h-[36px] items-center rounded-md px-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                                >
                                  {col.seoName}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </li>

                  <li className="py-1">
                    <a
                      href="/projects"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-base font-medium text-foreground transition-colors",
                        pathname.startsWith("/projects")
                          ? "border-l-4 border-primary bg-secondary font-semibold"
                          : "hover:bg-muted"
                      )}
                    >
                      <span>Projects</span>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                    </a>
                  </li>

                  <li className="py-1">
                    <Link
                      href="/stories"
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex min-h-[44px] items-center rounded-lg px-3.5 text-base font-medium text-foreground transition-colors",
                        pathname.startsWith("/stories")
                          ? "border-l-4 border-primary bg-secondary font-semibold"
                          : "hover:bg-muted"
                      )}
                    >
                      Stories
                    </Link>
                  </li>

                  <li className="py-1">
                    <Link
                      href="/board"
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-base font-medium text-foreground transition-colors",
                        pathname.startsWith("/board")
                          ? "border-l-4 border-primary bg-secondary font-semibold"
                          : "hover:bg-muted"
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <ClipboardList className="h-4 w-4 text-foreground" />
                        Inquiry Board
                      </span>
                      <span className="inline-flex h-6 min-w-[24px] items-center justify-center rounded-full bg-primary px-2 text-xs font-bold text-primary-foreground">
                        {totalCount}
                      </span>
                    </Link>
                  </li>
                </ul>

                {/* Secondary studio links in mobile drawer */}
                <div className="mt-4 border-t border-border pt-3">
                  <p className="mb-1.5 px-3.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Studio
                  </p>
                  <ul className="space-y-1">
                    <li>
                      <Link
                        href="/about-us"
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex min-h-[42px] items-center rounded-lg px-3.5 text-sm font-medium text-foreground transition-colors",
                          pathname.startsWith("/about-us")
                            ? "border-l-4 border-primary bg-secondary font-semibold"
                            : "hover:bg-muted"
                        )}
                      >
                        About Us
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/contact-us"
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex min-h-[42px] items-center rounded-lg px-3.5 text-sm font-medium text-foreground transition-colors",
                          pathname.startsWith("/contact-us")
                            ? "border-l-4 border-primary bg-secondary font-semibold"
                            : "hover:bg-muted"
                        )}
                      >
                        Contact Us
                      </Link>
                    </li>
                  </ul>
                </div>
              </nav>

              {/* Compact WhatsApp & Instagram links at drawer bottom */}
              <div className="border-t border-border bg-muted/60 p-4">
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Connect
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--whatsapp)] px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--whatsapp-hover)] active:bg-[var(--whatsapp-hover)]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    WhatsApp
                  </a>
                  {INSTAGRAM_URL && (
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-input bg-card px-3.5 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted active:bg-accent"
                    >
                      <InstagramIcon className="h-4 w-4 shrink-0" />
                      Instagram
                    </a>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Desktop Morphing Mega-Menu Panel */}
      <HeaderMegaMenu
        activeTab={openMegaTab}
        menuData={menuData}
        onClose={() => {
          clearTimers();
          setOpenMegaTab(null);
        }}
        onMouseEnter={handlePanelMouseEnter}
        onMouseLeave={scheduleClose}
      />
    </header>
  );
}
