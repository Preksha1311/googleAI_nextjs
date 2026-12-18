"use client";

import React, { useState } from "react";
import { Check, ClipboardPlus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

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

export function FocusCards({
  cards,
  onAddToBoard,
  addedKeys,
}: {
  cards: FocusProjectCard[];
  onAddToBoard: (card: FocusProjectCard) => void;
  addedKeys: Record<number, boolean>;
}) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card, index) => {
        const isAdded = Boolean(addedKeys[card.id]);
        return (
          <div
            key={card.id}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
            className={cn(
              "group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm transition-all duration-300 ease-out",
              hovered !== null && hovered !== index && "sm:opacity-80 sm:scale-[0.98]"
            )}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1E1813]">
              <img
                src={card.src}
                alt={card.alt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1E1813]/90 via-[#1E1813]/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-[#FAF6F0]">
                {card.location && (
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E8B968]">
                    {card.location}
                  </p>
                )}
                <h2 className="font-display text-2xl font-semibold leading-snug text-white">
                  {card.title}
                </h2>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-4 p-5">
              {card.excerpt && (
                <p className="line-clamp-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {card.excerpt}
                </p>
              )}
              <Button
                type="button"
                variant={isAdded ? "secondary" : "default"}
                onClick={() => onAddToBoard(card)}
                className="w-full"
              >
                {isAdded ? (
                  <>
                    <Check className="h-4 w-4 text-[#1E6B47]" />
                    Added to Inquiry Board
                  </>
                ) : (
                  <>
                    <ClipboardPlus className="h-4 w-4" />
                    Direct Add to Board
                  </>
                )}
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
