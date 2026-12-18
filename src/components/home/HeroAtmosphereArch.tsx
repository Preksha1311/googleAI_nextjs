"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Layers, Pause, Play } from "lucide-react";
import type { ResolvedHeroAtmosphere } from "@/config/hero";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SLIDE_INTERVAL_MS = 6500;
const SWIPE_THRESHOLD_PX = 40;

/**
 * Architectural 7-cusp Jaipur pointed arch geometry:
 * - Normalized path (0..1) for SVG <clipPath clipPathUnits="objectBoundingBox">
 * - Matching 400x500 path for crisp 1px outer SVG hairline stroke
 */
const ARCH_CLIP_PATH_D =
  "M 0 1 L 0 0.34 Q 0.03 0.264 0.085 0.228 Q 0.13 0.148 0.23 0.132 Q 0.30 0.064 0.40 0.064 Q 0.455 0.052 0.50 0.016 Q 0.545 0.052 0.60 0.064 Q 0.70 0.064 0.77 0.132 Q 0.87 0.148 0.915 0.228 Q 0.97 0.264 1 0.34 L 1 1 Z";

const ARCH_STROKE_PATH_D =
  "M 0.5 499.5 L 0.5 170 Q 12 132 34 114 Q 52 74 92 66 Q 120 32 160 32 Q 182 26 200 8 Q 218 26 240 32 Q 280 32 308 66 Q 348 74 366 114 Q 388 132 399.5 170 L 399.5 499.5 Z";

interface HeroAtmosphereArchProps {
  atmospheres: ResolvedHeroAtmosphere[];
}

export function HeroAtmosphereArch({ atmospheres }: HeroAtmosphereArchProps) {
  const prefersReducedMotion = useReducedMotion();
  const rawClipId = useId();
  const clipId = `jaipur-arch-${rawClipId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const [activeIndex, setActiveIndex] = useState(0);
  const [manualPaused, setManualPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touchDragging, setTouchDragging] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const count = atmospheres.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const active = atmospheres[safeIndex];

  const selectSlide = useCallback(
    (index: number) => {
      if (count <= 0) return;
      const next = ((index % count) + count) % count;
      setActiveIndex(next);
      setCycleKey((k) => k + 1);
    },
    [count]
  );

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
    touchDragging ||
    tabHidden;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % count);
      setCycleKey((k) => k + 1);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [isPaused, count, activeIndex, cycleKey]);

  if (!active) return null;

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
        if (delta > 0) selectSlide(safeIndex + 1);
        else selectSlide(safeIndex - 1);
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const renderThemeIndex = (className?: string) => (
    <div
      className={cn("space-y-3", className)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Lighting atmosphere showcase"
          className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-5"
        >
          {atmospheres.map((item, idx) => {
            const isSelected = idx === safeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectSlide(idx)}
                className={cn(
                  "inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold tracking-[0.14em] tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm",
                  isSelected
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span className="font-mono text-[11px]">
                  {isSelected ? `[${item.number}]` : item.number}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Accessible Pause / Play toggle tucked at far right */}
        {count > 1 && !prefersReducedMotion && (
          <button
            type="button"
            onClick={() => setManualPaused((p) => !p)}
            aria-pressed={manualPaused}
            aria-label={manualPaused ? "Resume showcase" : "Pause showcase"}
            title={manualPaused ? "Resume showcase" : "Pause showcase"}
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

      {/* Razor-thin 1px baseline progress bar with animated leading node */}
      <div className="relative h-px w-full bg-border">
        <div
          key={`progress-${safeIndex}-${cycleKey}`}
          style={
            prefersReducedMotion
              ? { width: "100%" }
              : {
                  animationName: "hero-progress-fill",
                  animationDuration: `${SLIDE_INTERVAL_MS}ms`,
                  animationTimingFunction: "linear",
                  animationFillMode: "forwards",
                  animationPlayState: isPaused ? "paused" : "running",
                }
          }
          className="relative h-full bg-primary"
        >
          <span
            aria-hidden="true"
            className="hidden lg:block absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-primary ring-2 ring-background"
          />
        </div>
      </div>
    </div>
  );

  return (
    <section
      aria-label="Parashar Lighting — Four-Atmosphere Jaipur Arch"
      className="relative overflow-x-hidden bg-background text-foreground"
    >
      {/* Hidden SVG clipPath definition using normalized objectBoundingBox coordinates */}
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        className="pointer-events-none absolute"
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={ARCH_CLIP_PATH_D} />
          </clipPath>
        </defs>
      </svg>

      <div className="mx-auto flex min-h-[82svh] max-w-[1200px] flex-col justify-center px-4 py-10 sm:px-6 md:py-12 lg:py-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN (~44% on lg+ -> 5 of 12 cols) */}
          <div className="flex flex-col justify-between space-y-8 lg:col-span-5">
            <div className="space-y-5">
              {/* Clean open top space — NO eyebrow pill */}
              <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]">
                Shaping spaces with timeless{" "}
                <span className="mt-1 block min-h-[1.18em] overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={active.id}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 12, filter: "blur(5px)" }
                      }
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -12, filter: "blur(5px)" }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0.15 : 0.4,
                        ease: "easeOut",
                      }}
                      className="inline-block text-[#5B6370] dark:text-[#9BA3AE]"
                    >
                      {active.headlineWord}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </h1>

              <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
                Handcrafted luxury chandeliers, custom architectural lighting,
                and bespoke décor shaped in Jaipur for hotels, palaces, and
                residences.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  asChild
                  variant="default"
                  size="lg"
                  className="dark:bg-gradient-to-b dark:from-[#F2F4F7] dark:to-[#D8DCE3] dark:text-[#141517] dark:hover:from-white dark:hover:to-[#E2E5EA]"
                >
                  <Link href="/products">
                    Explore Products
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="bg-transparent border-border hover:bg-muted"
                >
                  <Link href="/collections">
                    <Layers className="h-4 w-4" />
                    Explore Collections
                  </Link>
                </Button>
              </div>
            </div>

            {/* Desktop & Tablet Theme Index + Proof Strip */}
            <div className="hidden space-y-5 lg:block">
              {renderThemeIndex()}

              <div className="border-t border-border/60 pt-4">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  <span className="text-foreground">400+ Projects Completed</span>
                  <span aria-hidden="true">|</span>
                  <span className="text-foreground">10M+ Items Delivered</span>
                  <span aria-hidden="true">|</span>
                  <span className="text-foreground">99% Client Satisfaction</span>
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT STAGE (~56% on lg+ -> 7 of 12 cols): Jaipur Cusped Arch + Kelvin Glow + Spec Plaque */}
          <div className="relative flex flex-col items-center lg:col-span-7 lg:items-end">
            <div
              className="relative w-full max-w-[440px] sm:max-w-[480px] lg:max-w-[500px]"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {/* Restrained Kelvin Ambient Glow behind the arch */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-10 -z-0 hidden rounded-full blur-3xl transition-[background] duration-[1200ms] ease-out dark:block"
                style={{
                  background: `radial-gradient(circle at 50% 48%, ${active.glowDark} 0%, transparent 72%)`,
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-10 -z-0 block rounded-full blur-3xl transition-[background] duration-[1200ms] ease-out dark:hidden"
                style={{
                  background: `radial-gradient(circle at 50% 48%, ${active.glowLight} 0%, transparent 72%)`,
                }}
              />

              {/* Monumental Scalloped Jaipur Arch Frame */}
              <div className="touch-pan-y relative z-10 aspect-[4/5] w-full max-h-[600px]">
                <div
                  className="relative h-full w-full overflow-hidden bg-[#E7E9ED] dark:bg-[#1C1E22]"
                  style={{ clipPath: `url(#${clipId})` }}
                >
                  <AnimatePresence mode="sync" initial={false}>
                    <motion.div
                      key={active.id}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, scale: 1.03 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0.15 : 0.85,
                        ease: "easeOut",
                      }}
                      className="absolute inset-0"
                    >
                      <img
                        src={active.image}
                        alt={active.imageAlt}
                        loading={safeIndex === 0 ? "eager" : "lazy"}
                        fetchPriority={safeIndex === 0 ? "high" : "auto"}
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Studio vignette safeguard so light/white cutouts look like framed museum plates */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 dark:bg-[radial-gradient(circle_at_center,transparent_52%,rgba(20,21,23,0.42)_100%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F1012]/55 via-[#0F1012]/15 to-transparent"
                  />
                </div>

                {/* Matching 1px outer SVG hairline stroke */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 500"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full text-[#CFD4DC] dark:text-[#343841]"
                >
                  <path
                    d={ARCH_STROKE_PATH_D}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </div>

              {/* Floating Museum Spec Plaque (overlaps lower-left edge on sm+, cleanly seated on mobile) */}
              <Link
                href={active.href}
                aria-label={`Explore ${active.title} (${active.label}, ${active.kelvin})`}
                className="group relative z-20 mx-auto -mt-8 block w-[92%] max-w-[320px] rounded-lg border border-border bg-[#FFFFFF] p-4 shadow-xl transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-[#1C1E22] sm:absolute sm:-left-8 sm:bottom-6 sm:mx-0 sm:mt-0 sm:w-[290px]"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] tabular-nums text-muted-foreground">
                  {active.number} &middot; {active.label} &mdash; {active.kelvin}
                </p>

                <p className="mt-1 truncate font-display text-xl font-semibold leading-snug text-foreground">
                  {active.title}
                </p>

                <div className="mt-3 flex items-center justify-between gap-3 border-t border-border pt-3">
                  <div className="flex items-center gap-2">
                    {active.swatches.map((swatch) => (
                      <span
                        key={swatch.name}
                        title={swatch.name}
                        aria-label={swatch.name}
                        style={{ background: swatch.gradient }}
                        className="h-4 w-4 rounded-full ring-1 ring-inset ring-black/25 dark:ring-white/25"
                      />
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">
                    <span className="sr-only">View atmosphere</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </div>
          </div>

          {/* Mobile & Tablet (<lg) Theme Index + Proof Strip below arch */}
          <div className="space-y-5 lg:hidden">
            {renderThemeIndex()}

            <div className="border-t border-border/60 pt-4">
              <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                <span className="text-foreground">400+ Projects Completed</span>
                <span aria-hidden="true">|</span>
                <span className="text-foreground">10M+ Items Delivered</span>
                <span aria-hidden="true">|</span>
                <span className="text-foreground">99% Client Satisfaction</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
