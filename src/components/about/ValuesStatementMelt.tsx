"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StudioValueItem {
  readonly number: string;
  readonly word: string;
  readonly caption: string;
}

const CYCLE_MS = 4600;

export function ValuesStatementMelt({
  values,
}: {
  values: readonly StudioValueItem[];
}) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [manualPaused, setManualPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  const count = values.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const active = values[safeIndex];

  useEffect(() => {
    const onVisibility = () => {
      setTabHidden(document.visibilityState === "hidden");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const isPaused =
    count <= 1 ||
    Boolean(prefersReducedMotion) ||
    manualPaused ||
    hovered ||
    focused ||
    tabHidden;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, count]);

  if (!active) return null;

  return (
    <section
      aria-label="What guides every piece at Parashar Lighting"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
      className="overflow-x-hidden border-b border-border/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          What Guides Every Piece
        </p>

        {/* Screen-reader clean active value announcement */}
        <h2 className="sr-only">
          {active.word}: {active.caption}
        </h2>

        {/* Giant Melting Display Word — reserved vertical height prevents layout jump */}
        <div
          aria-hidden="true"
          className="relative mx-auto mt-4 flex min-h-[clamp(5.25rem,14vw,11rem)] items-center justify-center px-2 py-2"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={active.word}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      filter: "blur(18px)",
                      scale: 0.94,
                      y: 8,
                      letterSpacing: "0.04em",
                    }
              }
              animate={{
                opacity: 1,
                filter: "blur(0px)",
                scale: 1,
                y: 0,
                letterSpacing: "-0.02em",
              }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      filter: "blur(18px)",
                      scale: 1.04,
                      y: -8,
                      letterSpacing: "0.04em",
                    }
              }
              transition={{
                duration: prefersReducedMotion ? 0.16 : 0.72,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="block max-w-full font-display text-[clamp(3.25rem,11vw,8.5rem)] font-semibold leading-[1.12] text-[#16181D] dark:text-[#F0F2F5]"
            >
              {active.word}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Synchronized Supporting Caption — reserved min-height */}
        <div className="mx-auto mt-2 flex min-h-[3.5rem] max-w-xl items-start justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={active.caption}
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -6 }}
              transition={{ duration: prefersReducedMotion ? 0.14 : 0.38 }}
              className="text-sm leading-relaxed text-muted-foreground sm:text-base"
            >
              {active.caption}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Quiet Horizontal Index Strip + Pause / Play Toggle */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-border/60 pt-6">
          <div
            role="tablist"
            aria-label="Studio values"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-6"
          >
            {values.map((item, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={item.word}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "inline-flex min-h-[36px] items-center gap-1.5 rounded-sm px-1 text-xs font-semibold tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isSelected
                      ? "text-foreground underline decoration-2 underline-offset-8"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span className="font-mono text-[11px] tabular-nums">
                    {item.number}
                  </span>
                  <span>{item.word}</span>
                </button>
              );
            })}
          </div>

          {count > 1 && !prefersReducedMotion && (
            <button
              type="button"
              onClick={() => setManualPaused((p) => !p)}
              aria-pressed={manualPaused}
              aria-label={manualPaused ? "Resume values" : "Pause values"}
              title={manualPaused ? "Resume values" : "Pause values"}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-input bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {manualPaused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
