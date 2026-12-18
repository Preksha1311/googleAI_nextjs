"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ClipboardList, Menu, X } from "lucide-react";
import { useBoardStore } from "@/store/board";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { href: "/", label: "Home", externalTab: false },
  { href: "/category", label: "Category", externalTab: false },
  { href: "/products", label: "Products", externalTab: false },
  { href: "/projects", label: "Projects", externalTab: true },
  { href: "/stories", label: "Stories", externalTab: false },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const items = useBoardStore((s) => s.items);
  const openBoard = useBoardStore((s) => s.openBoard);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const totalCount = mounted
    ? items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-base)]">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 text-[var(--color-text)]"
        >
          <img src="/logo-mark.svg" alt="" className="h-8 w-8 shrink-0" />
          <span className="whitespace-nowrap font-display text-lg font-bold tracking-tight sm:text-2xl">
            Parashar Handicrafts
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-5 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if (item.externalTab) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium transition-colors hover:text-[var(--color-primary)]",
                    active
                      ? "text-[var(--color-primary)] underline decoration-2 underline-offset-8"
                      : "text-[var(--color-text)]"
                  )}
                >
                  {item.label}
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-muted)]" />
                </a>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "whitespace-nowrap text-sm font-medium transition-colors hover:text-[var(--color-primary)]",
                  active
                    ? "text-[var(--color-primary)] underline decoration-2 underline-offset-8"
                    : "text-[var(--color-text)]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={openBoard}
            aria-label={`Open Inquiry Board (${totalCount} items)`}
            className="relative min-h-[44px] gap-2 rounded-full border-[var(--color-border)] bg-[var(--color-card)] px-3.5 sm:px-4"
          >
            <ClipboardList className="h-4 w-4 text-[var(--color-primary)]" />
            <span className="whitespace-nowrap text-sm font-semibold">
              Board
            </span>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[var(--color-primary)] px-1.5 text-xs font-bold text-white">
              {totalCount}
            </span>
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-[var(--color-border)] bg-[var(--color-base)] px-4 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.externalTab) {
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "flex min-h-[44px] items-center justify-between rounded-lg px-3 text-base font-medium",
                        active
                          ? "bg-[var(--color-surface)] font-semibold text-[var(--color-primary)]"
                          : "text-[var(--color-text)] hover:bg-[var(--color-surface)]"
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-[var(--color-muted)]" />
                    </a>
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium",
                      active
                        ? "bg-[var(--color-surface)] font-semibold text-[var(--color-primary)]"
                        : "text-[var(--color-text)] hover:bg-[var(--color-surface)]"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/board"
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[var(--color-text)] hover:bg-[var(--color-surface)]"
              >
                Inquiry Board ({totalCount})
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
