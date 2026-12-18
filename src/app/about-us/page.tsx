import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { ABOUT_CONFIG } from "@/config/about";
import { getAllProducts } from "@/lib/cms";
import { ValuesStatementMelt } from "@/components/about/ValuesStatementMelt";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    absolute: "About Us | Parashar Lighting — Jaipur",
  },
  description:
    "Discover Parashar Lighting's Jaipur atelier — handcrafted chandeliers, bespoke lamps, glass & inlay artistry, and hospitality-scale lighting production.",
};

const FALLBACK_ATELIER_IMAGE =
  "https://marvelous-darkorchid-hippopotamus-97.hostingersite.com/cms/wp-content/uploads/2026/12/PHOTO-2026-10-22-07-21-14.jpg";

export default async function AboutUsPage() {
  let focalImage: string = ABOUT_CONFIG.focalImage;
  let focalAlt: string = ABOUT_CONFIG.focalImageAlt;

  if (!focalImage) {
    try {
      const products = await getAllProducts();
      const firstWithImg = products.find((p) => Boolean(p.images?.[0]?.src));
      if (firstWithImg) {
        focalImage = firstWithImg.images[0].src;
        focalAlt = firstWithImg.images[0].alt || firstWithImg.name;
      } else {
        focalImage = FALLBACK_ATELIER_IMAGE;
      }
    } catch {
      focalImage = FALLBACK_ATELIER_IMAGE;
    }
  }

  return (
    <div>
      {/* 1. Editorial Hero + Focal Image + Proof Strip */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
          <div className="space-y-6 lg:col-span-7">
            <Badge variant="secondary" className="gap-1.5 px-4 py-1.5 text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              {ABOUT_CONFIG.eyebrow}
            </Badge>

            <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {ABOUT_CONFIG.headline}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {ABOUT_CONFIG.intro}
            </p>

            <p className="text-xs font-medium text-muted-foreground">
              {ABOUT_CONFIG.workshopMilestone}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Button asChild variant="default" size="lg">
                <Link href="/contact-us">
                  Start an Inquiry
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="/projects" target="_blank" rel="noopener noreferrer">
                  View Projects
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-border bg-card p-3 shadow-md">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted sm:aspect-[4/5]">
                <img
                  src={focalImage}
                  alt={focalAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Proof Strip */}
        <div className="border-t border-border bg-muted">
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
      </section>

      {/* 1b. Melting Studio Values Statement (About 13) */}
      <ValuesStatementMelt values={ABOUT_CONFIG.studioValues} />

      {/* 2. Our Story (Split Layout) */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Our Story
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl">
              Jaipur craftsmanship built for contemporary &amp; heritage
              architecture.
            </h2>
            <p className="text-base font-medium leading-relaxed text-foreground">
              {ABOUT_CONFIG.storyLead}
            </p>
            <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {ABOUT_CONFIG.storyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Optional Editable Founder / Workshop Note Block */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <div className="space-y-4">
                <Badge variant="outline">{ABOUT_CONFIG.founderNote.label}</Badge>
                <blockquote className="font-display text-2xl font-semibold leading-snug text-foreground">
                  &ldquo;{ABOUT_CONFIG.founderNote.quote}&rdquo;
                </blockquote>
              </div>
              <p className="mt-6 border-t border-border pt-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                &mdash; {ABOUT_CONFIG.founderNote.attribution}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. "Under One Roof" Capabilities (4 bordered cards) */}
      <section className="border-y border-border bg-muted/45 py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mb-10 max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Capabilities
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
              Under One Roof
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Integrated design, metalcraft, glasswork, shades, and furniture
              fabrication in Jaipur.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_CONFIG.capabilities.map((cap) => (
              <div
                key={cap.number}
                className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {cap.number}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-foreground">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. "How We Build" 4-Step Process Strip */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
        <div className="mb-10 max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            From Brief to Site
          </p>
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            How We Build
          </h2>
        </div>

        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_CONFIG.processSteps.map((item) => (
            <li
              key={item.step}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {item.step}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* 5. Hospitality & Landmark Roster (calm typographic grid — distinct from marquee) */}
      <section className="border-y border-border bg-card py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mb-10 max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Hospitality &amp; Landmark Roster
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
              Trusted by Iconic Properties
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Selected luxury hotels, royal palaces, and landmark enterprise
              venues illuminated by Parashar Lighting.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_CONFIG.clients.map((client) => (
              <div
                key={client.name}
                className="flex flex-col justify-between bg-background p-5"
              >
                <p className="font-display text-xl font-semibold text-foreground">
                  {client.name}
                </p>
                <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {client.category}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Showroom & Dual CTA Band */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-border bg-muted p-8 sm:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Visit Our Jaipur Showroom
              </p>
              <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                Experience finishes &amp; proportions in person.
              </h2>
              <p className="inline-flex items-start gap-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-foreground" />
                <span>{ABOUT_CONFIG.showroomAddress}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Button asChild variant="outline" size="lg">
                <a href="/projects" target="_blank" rel="noopener noreferrer">
                  View Projects
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="default" size="lg">
                <Link href="/contact-us">
                  Start an Inquiry
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
