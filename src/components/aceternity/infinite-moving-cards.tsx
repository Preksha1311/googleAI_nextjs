"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export interface MovingLogoItem {
  id: string;
  name: string;
  subtitle?: string;
  monogram: string;
}

export function InfiniteMovingCards({
  items,
  direction = "left",
  speed = "normal",
  pauseOnHover = true,
  className,
}: {
  items: MovingLogoItem[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!containerRef.current || !scrollerRef.current) return;
    const scrollerContent = Array.from(scrollerRef.current.children);
    if (scrollerContent.length === items.length) {
      scrollerContent.forEach((item) => {
        const duplicated = item.cloneNode(true) as HTMLElement;
        duplicated.setAttribute("aria-hidden", "true");
        scrollerRef.current?.appendChild(duplicated);
      });
    }

    containerRef.current.style.setProperty(
      "--animation-direction",
      direction === "left" ? "forwards" : "reverse"
    );
    const duration =
      speed === "fast" ? "20s" : speed === "normal" ? "38s" : "65s";
    containerRef.current.style.setProperty("--animation-duration", duration);
    setStart(true);
  }, [direction, speed, items.length]);

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        className={cn(
          "scroller relative z-10 max-w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_12%,white_88%,transparent)]",
          className
        )}
      >
        <ul
          ref={scrollerRef}
          style={{ animationPlayState: paused ? "paused" : "running" }}
          className={cn(
            "flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-2",
            start && "animate-scroll",
            pauseOnHover && "hover:[animation-play-state:paused]"
          )}
        >
          {items.map((item) => (
            <li
              key={item.id}
              className="flex w-[220px] shrink-0 items-center gap-3.5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-4 shadow-sm"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1E1813] font-display text-lg font-bold text-[#E8B968]">
                {item.monogram}
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-lg font-semibold text-[var(--color-text)]">
                  {item.name}
                </p>
                {item.subtitle && (
                  <p className="truncate text-xs text-[var(--color-muted)]">
                    {item.subtitle}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-muted)] transition-colors hover:bg-[var(--color-surface)] hover:text-[var(--color-text)]"
        >
          {paused ? (
            <>
              <Play className="h-3.5 w-3.5" />
              Resume carousel
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5" />
              Pause carousel
            </>
          )}
        </button>
      </div>
    </div>
  );
}
