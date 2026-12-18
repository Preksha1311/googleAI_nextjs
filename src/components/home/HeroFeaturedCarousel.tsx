"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import type { HeroSlide } from "@/config/hero";
import { cn } from "@/lib/utils";

const AUTO_ADVANCE_MS = 5500;
const SWIPE_THRESHOLD_PX = 40;

export function HeroFeaturedCarousel({ slides }: { slides: HeroSlide[] }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [manualPaused, setManualPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touchDragging, setTouchDragging] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const count = slides.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    const onVisibility = () => {
      setTabHidden(document.visibilityState === "hidden");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const isAutoPlaying =
    count > 1 &&
    !prefersReducedMotion &&
    !manualPaused &&
    !hovered &&
    !focused &&
    !touchDragging &&
    !tabHidden;

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, count]);

  if (count === 0) return null;

  const current = slides[safeIndex];

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setTouchDragging(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = () => {
    setTouchDragging(false);
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const delta = touchStartX.current - touchEndX.current;
      if (Math.abs(delta) >= SWIPE_THRESHOLD_PX) {
        if (delta > 0) goNext();
        else goPrev();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured lighting showcase"
      className="space-y-3"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
    >
      {/* Locked aspect-ratio frame prevents vertical layout shift */}
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="touch-pan-y group relative aspect-[4/3] w-full max-h-[520px] overflow-hidden rounded-3xl border border-border bg-card shadow-md sm:aspect-[4/5]"
      >
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={`${current.href}-${safeIndex}`}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 1.03 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img
              src={current.image}
              alt={current.alt}
              loading={safeIndex === 0 ? "eager" : "lazy"}
              fetchPriority={safeIndex === 0 ? "high" : "auto"}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Neutral dark gradient scrim for crisp legibility over bright or dark imagery */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#121212]/85 via-[#121212]/45 to-transparent"
        />

        {/* Slide counter pill top-left when >1 slide */}
        {count > 1 && (
          <div className="absolute left-4 top-4 z-10 rounded-full border border-white/15 bg-[#121212]/70 px-3 py-1 text-xs font-semibold tracking-wider text-white backdrop-blur-sm">
            {String(safeIndex + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </div>
        )}

        {/* Prev / Next arrows top-right when >1 slide */}
        {count > 1 && (
          <div className="absolute right-4 top-4 z-10 flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous featured piece"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#121212]/70 text-white backdrop-blur-sm transition-colors hover:bg-[#121212]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next featured piece"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#121212]/70 text-white backdrop-blur-sm transition-colors hover:bg-[#121212]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Overlay eyebrow, title, and View Spec CTA */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-5">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E5DDC9]">
              {current.eyebrow}
            </p>
            <p className="mt-0.5 truncate font-display text-2xl font-semibold text-white sm:text-3xl">
              {current.title}
            </p>
          </div>

          <Link
            href={current.href}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#F5F0E6] px-4 py-1.5 text-xs font-semibold text-[#141414] shadow-sm transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {current.ctaLabel}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Bottom controls: dot indicators + Pause/Play toggle */}
      {count > 1 && (
        <div className="flex items-center justify-between gap-3 px-1">
          <div
            role="tablist"
            aria-label="Choose featured slide"
            className="flex items-center gap-2"
          >
            {slides.map((slide, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={`${slide.href}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`View slide ${idx + 1}: ${slide.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "w-7 bg-primary"
                      : "w-2 bg-input hover:bg-muted-foreground"
                  )}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setManualPaused((p) => !p)}
            aria-pressed={manualPaused}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-input bg-card px-3 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {manualPaused ? (
              <>
                <Play className="h-3 w-3" />
                Resume
              </>
            ) : (
              <>
                <Pause className="h-3 w-3" />
                Pause
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
