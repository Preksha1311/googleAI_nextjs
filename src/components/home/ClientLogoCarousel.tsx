import React from "react";
import {
  InfiniteMovingCards,
  type MovingLogoItem,
} from "@/components/aceternity/infinite-moving-cards";

/**
 * Real hospitality & enterprise clients for Parashar Lighting.
 * Easily swappable with SVG or image logos whenever ready.
 */
export const CLIENT_LOGOS: MovingLogoItem[] = [
  {
    id: "fairmont",
    name: "Fairmont Hotels & Resorts",
    subtitle: "Luxury Hospitality",
    monogram: "FH",
  },
  {
    id: "raffles",
    name: "Raffles",
    subtitle: "Heritage Hospitality",
    monogram: "RF",
  },
  {
    id: "udai-vilas",
    name: "Udai Vilas (Udaipur)",
    subtitle: "Palace Resort",
    monogram: "UV",
  },
  {
    id: "itc-hotels",
    name: "ITC Hotels",
    subtitle: "Hospitality Group",
    monogram: "IT",
  },
  {
    id: "accord-hotels",
    name: "Accord Hotels",
    subtitle: "Hospitality",
    monogram: "AH",
  },
  {
    id: "alsisar-hotels",
    name: "Alsisar Hotels",
    subtitle: "Heritage Properties",
    monogram: "AL",
  },
  {
    id: "reliance-industries",
    name: "Reliance Industries",
    subtitle: "Enterprise",
    monogram: "RI",
  },
  {
    id: "hilton",
    name: "Hilton Hotels & Resorts",
    subtitle: "Global Hospitality",
    monogram: "HH",
  },
  {
    id: "umaid-bhawan",
    name: "Umaid Bhawan Palace",
    subtitle: "Royal Palace",
    monogram: "UB",
  },
  {
    id: "noor-mahal",
    name: "Noor Mahal Palace (Karnal)",
    subtitle: "Palace Hotel",
    monogram: "NM",
  },
  {
    id: "hyatt-regency",
    name: "Hyatt Regency",
    subtitle: "Luxury Hospitality",
    monogram: "HR",
  },
  {
    id: "jio-world",
    name: "Jio World Convention Centre",
    subtitle: "Landmark Venue",
    monogram: "JW",
  },
];

export function ClientLogoCarousel({
  logos = CLIENT_LOGOS,
}: {
  logos?: MovingLogoItem[];
}) {
  return (
    <section
      aria-label="Hospitality and enterprise clients of Parashar Lighting"
      className="border-b border-[var(--color-border)] bg-[var(--color-surface)]/70 py-14"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
              Trusted Hospitality &amp; Enterprise Partners
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
              Illuminating Iconic Properties
            </h2>
          </div>
          <p className="text-sm text-[var(--color-muted)]">
            Selected palaces, luxury hotels, and landmark venues we have crafted
            lighting for.
          </p>
        </div>

        <InfiniteMovingCards items={logos} direction="left" speed="slow" />
      </div>
    </section>
  );
}
