import React from "react";
import Link from "next/link";
import { ArrowRight, Layers, Sparkles } from "lucide-react";
import type { HeroSlide } from "@/config/hero";
import { HeroHighlight } from "@/components/aceternity/hero-highlight";
import { HeroFeaturedCarousel } from "@/components/home/HeroFeaturedCarousel";
import { FlipWords } from "@/components/ui/flip-words";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface HeroSectionProps {
  eyebrow?: string;
  description?: string;
  slides?: HeroSlide[];
}

const HERO_FLIP_WORDS = ["ambience.", "warmth.", "heritage.", "elegance."];

export function HeroSection({
  eyebrow = "Architectural & Bespoke Lighting",
  description = "From grand hospitality chandeliers to sculptural table and wall lamps, Parashar Lighting partners with architects, luxury hotels, and interior studios to craft warm lighting that lasts.",
  slides = [],
}: HeroSectionProps) {
  return (
    <div>
      <HeroHighlight containerClassName="min-h-[520px] py-14 md:py-22">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-12">
          <div className="space-y-6 md:col-span-7">
            <Badge variant="secondary" className="gap-1.5 px-4 py-1.5 text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              {eyebrow}
            </Badge>

            <h1 className="font-display text-4xl font-bold leading-[1.15] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Shaping spaces with timeless
              <span className="mt-2 block">
                <FlipWords words={HERO_FLIP_WORDS} />
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button asChild variant="default" size="lg">
                <Link href="/products">
                  Explore Products
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/collections">
                  <Layers className="h-4 w-4" />
                  Explore Collections
                </Link>
              </Button>
            </div>
          </div>

          {slides.length > 0 && (
            <div className="md:col-span-5">
              <HeroFeaturedCarousel slides={slides} />
            </div>
          )}
        </div>
      </HeroHighlight>

      {/* Proof Strip */}
      <div className="border-y border-border bg-muted">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 py-4 text-center text-xs font-semibold uppercase tracking-widest text-foreground sm:px-6 sm:text-sm">
          <span>400+ Projects Completed</span>
          <span
            aria-hidden="true"
            className="hidden text-muted-foreground sm:inline"
          >
            |
          </span>
          <span>10M+ Items Delivered</span>
          <span
            aria-hidden="true"
            className="hidden text-muted-foreground sm:inline"
          >
            |
          </span>
          <span>99% Client Satisfaction</span>
        </div>
      </div>
    </div>
  );
}
