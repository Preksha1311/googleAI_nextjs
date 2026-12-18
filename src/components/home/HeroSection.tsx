import React from "react";
import Link from "next/link";
import { ArrowRight, Layers, Sparkles } from "lucide-react";
import { HeroHighlight, Highlight } from "@/components/aceternity/hero-highlight";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface HeroSectionProps {
  eyebrow?: string;
  headingPrefix?: string;
  headingHighlight?: string;
  headingSuffix?: string;
  description?: string;
  featuredImage?: string;
  featuredTitle?: string;
  featuredSlug?: string;
}

export function HeroSection({
  eyebrow = "Architectural & Bespoke Lighting",
  headingPrefix = "Handcrafted fixtures shaped for ",
  headingHighlight = "enduring spaces",
  headingSuffix = ".",
  description = "From grand hospitality chandeliers to sculptural table and wall lamps, Parashar Lighting partners with architects, luxury hotels, and interior studios to craft warm lighting that lasts.",
  featuredImage,
  featuredTitle,
  featuredSlug,
}: HeroSectionProps) {
  return (
    <div>
      <HeroHighlight containerClassName="min-h-[540px] py-16 md:py-24">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-12">
          <div className="space-y-6 md:col-span-7">
            <Badge variant="brass" className="gap-1.5 px-4 py-1.5 text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              {eyebrow}
            </Badge>

            <h1 className="font-display text-4xl font-bold leading-[1.12] tracking-tight text-[#FAF6F0] sm:text-5xl lg:text-6xl">
              {headingPrefix}
              <Highlight>{headingHighlight}</Highlight>
              {headingSuffix}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#D8CEC0] sm:text-lg">
              {description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button asChild size="lg">
                <Link href="/products">
                  Explore Products
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-[#5B4B3C] bg-[#2B221B] text-[#FAF6F0] hover:bg-[#3A2E25] hover:text-white"
              >
                <Link href="/category">
                  <Layers className="h-4 w-4 text-[#E8B968]" />
                  Filter by Category
                </Link>
              </Button>
            </div>
          </div>

          {featuredImage && featuredTitle && featuredSlug && (
            <div className="md:col-span-5">
              <Link
                href={`/products/${featuredSlug}`}
                className="group block overflow-hidden rounded-3xl border border-[#3E3126] bg-[#2B221B] p-4 shadow-2xl transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-[#1E1813]">
                  <img
                    src={featuredImage}
                    alt={featuredTitle}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-4 px-1">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#E8B968]">
                      Signature Piece
                    </p>
                    <p className="font-display text-2xl font-semibold text-[#FAF6F0]">
                      {featuredTitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#9A3B1E] px-4 py-1.5 text-xs font-semibold text-white">
                    View Spec
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </div>
          )}
        </div>
      </HeroHighlight>

      {/* Subtle Proof Strip */}
      <div className="border-b border-[var(--color-border)] bg-[var(--color-card)]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 py-4 text-center text-xs font-semibold uppercase tracking-widest text-[var(--color-muted)] sm:px-6 sm:text-sm">
          <span className="text-[var(--color-text)]">400+ Projects Completed</span>
          <span aria-hidden="true" className="hidden text-[var(--color-border)] sm:inline">|</span>
          <span className="text-[var(--color-text)]">10M+ Items Delivered</span>
          <span aria-hidden="true" className="hidden text-[var(--color-border)] sm:inline">|</span>
          <span className="text-[var(--color-text)]">99% Client Satisfaction</span>
        </div>
      </div>
    </div>
  );
}
