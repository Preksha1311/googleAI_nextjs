"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface MasonryBentoItem {
  id: string | number;
  title: string;
  eyebrow?: string;
  description?: string;
  image: string;
  alt: string;
  href?: string;
  externalTab?: boolean;
  ctaLabel?: string;
}

interface MasonryBentoGridProps {
  items: MasonryBentoItem[];
  className?: string;
}

/**
 * Computes responsive asymmetric bento spans so both 3-item starter sets
 * (1 hero left spanning 2 rows + 2 stacked right) and larger sets
 * (alternating 7/5 and 5/7 masonry rows) stay balanced with zero gaps.
 */
function getBentoSpanClasses(index: number, total: number): {
  card: string;
  media: string;
} {
  if (total === 1) {
    return {
      card: "md:col-span-2 lg:col-span-12",
      media: "aspect-[4/3] sm:aspect-[16/9]",
    };
  }

  if (total === 2) {
    return {
      card: "md:col-span-1 lg:col-span-6",
      media: "aspect-[4/3]",
    };
  }

  if (total === 3) {
    if (index === 0) {
      return {
        card: "md:col-span-2 lg:col-span-7 lg:row-span-2",
        media: "aspect-[4/3] lg:h-full lg:min-h-[420px] lg:aspect-auto",
      };
    }
    return {
      card: "md:col-span-1 lg:col-span-5",
      media: "aspect-[4/3] lg:aspect-[16/10]",
    };
  }

  // For 4+ items: alternating asymmetric masonry rhythm (7/5, 5/7, 6/6)
  const mod = index % 6;
  if (mod === 0) {
    return {
      card: "md:col-span-2 lg:col-span-7",
      media: "aspect-[4/3] sm:aspect-[16/10]",
    };
  }
  if (mod === 1) {
    return {
      card: "md:col-span-1 lg:col-span-5",
      media: "aspect-[4/3] lg:aspect-[5/4]",
    };
  }
  if (mod === 2) {
    return {
      card: "md:col-span-1 lg:col-span-5",
      media: "aspect-[4/3] lg:aspect-[5/4]",
    };
  }
  if (mod === 3) {
    return {
      card: "md:col-span-2 lg:col-span-7",
      media: "aspect-[4/3] sm:aspect-[16/10]",
    };
  }
  return {
    card: "md:col-span-1 lg:col-span-6",
    media: "aspect-[4/3]",
  };
}

export function MasonryBentoGrid({ items, className }: MasonryBentoGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12",
        className
      )}
    >
      {items.map((item, index) => {
        const span = getBentoSpanClasses(index, items.length);
        const isHeroFeature = items.length === 3 && index === 0;

        const cardInner = (
          <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-lg">
            {/* Image with always-visible high-contrast bottom scrim */}
            <div
              className={cn(
                "relative w-full overflow-hidden bg-muted",
                isHeroFeature ? "flex-1" : "",
                span.media
              )}
            >
              <img
                src={item.image}
                alt={item.alt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#121212]/85 via-[#121212]/45 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                {item.eyebrow && (
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E5DDC9]">
                    {item.eyebrow}
                  </p>
                )}
                <h2
                  className={cn(
                    "mt-1 font-display font-semibold leading-snug text-white",
                    isHeroFeature
                      ? "text-2xl sm:text-3xl lg:text-4xl"
                      : "text-2xl"
                  )}
                >
                  {item.title}
                </h2>
              </div>
            </div>

            {/* Always-visible caption & optional link cue in solid card surface */}
            {(item.description || item.ctaLabel) && (
              <div className="flex flex-col justify-between gap-3 border-t border-border bg-card p-5">
                {item.description && (
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                )}
                {item.ctaLabel && (
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">
                    {item.ctaLabel}
                    {item.externalTab ? (
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    ) : (
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    )}
                  </span>
                )}
              </div>
            )}
          </div>
        );

        return (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.35,
              delay: Math.min(index * 0.05, 0.25),
              ease: "easeOut",
            }}
            className={cn("group flex h-full flex-col", span.card)}
          >
            {item.href ? (
              item.externalTab ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {cardInner}
                </a>
              ) : (
                <Link
                  href={item.href}
                  className="block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {cardInner}
                </Link>
              )
            ) : (
              cardInner
            )}
          </motion.article>
        );
      })}
    </div>
  );
}
