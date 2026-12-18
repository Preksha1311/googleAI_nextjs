"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export interface FocusProjectCard {
  id: number;
  slug: string;
  title: string;
  location?: string;
  excerpt?: string;
  src: string;
  alt: string;
  isSample?: boolean;
}

/**
 * Pure visual gallery showcase (no Inquiry Board actions).
 */
export function FocusCards({ cards }: { cards: FocusProjectCard[] }) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card, index) => (
        <article
          key={card.id}
          id={card.slug}
          onMouseEnter={() => setHovered(index)}
          onMouseLeave={() => setHovered(null)}
          className={cn(
            "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 ease-out",
            hovered !== null &&
              hovered !== index &&
              "sm:scale-[0.98] sm:opacity-85"
          )}
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
            <img
              src={card.src}
              alt={card.alt}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/55 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 text-white">
              {card.location && (
                <p className="text-xs font-semibold uppercase tracking-wider text-[#CFD4DC]">
                  {card.location}
                </p>
              )}
              <h2 className="font-display text-2xl font-semibold leading-snug text-white">
                {card.title}
              </h2>
            </div>
          </div>

          {card.excerpt && (
            <div className="p-5">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {card.excerpt}
              </p>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
