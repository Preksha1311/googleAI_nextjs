import React from "react";
import {
  InfiniteMovingCards,
  type MovingLogoItem,
} from "@/components/aceternity/infinite-moving-cards";

/**
 * Easily swappable client & trade partner logo slots.
 * Replace entries or swap in SVG/image logos whenever ready.
 */
export const CLIENT_LOGOS: MovingLogoItem[] = [
  {
    id: "client-1",
    name: "Atelier Amber",
    subtitle: "Hospitality Interiors",
    monogram: "AA",
  },
  {
    id: "client-2",
    name: "Studio Deccan",
    subtitle: "Residential Architecture",
    monogram: "SD",
  },
  {
    id: "client-3",
    name: "Haveli Collective",
    subtitle: "Heritage Boutiques",
    monogram: "HC",
  },
  {
    id: "client-4",
    name: "Kala & Co.",
    subtitle: "Spatial Design",
    monogram: "KC",
  },
  {
    id: "client-5",
    name: "Vana Resorts",
    subtitle: "Luxury Retreats",
    monogram: "VR",
  },
  {
    id: "client-6",
    name: "Noor Architects",
    subtitle: "Lighting Consultants",
    monogram: "NA",
  },
];

export function ClientLogoCarousel({
  logos = CLIENT_LOGOS,
}: {
  logos?: MovingLogoItem[];
}) {
  return (
    <section
      aria-label="Trusted by design studios and hospitality partners"
      className="border-b border-[var(--color-border)] bg-[var(--color-surface)]/70 py-14"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
              Trade &amp; Studio Partners
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
              Trusted by Architects &amp; Spaces
            </h2>
          </div>
          <p className="text-sm text-[var(--color-muted)]">
            Selected studios, residences, and boutique hospitality collaborations.
          </p>
        </div>

        <InfiniteMovingCards items={logos} direction="left" speed="normal" />
      </div>
    </section>
  );
}
