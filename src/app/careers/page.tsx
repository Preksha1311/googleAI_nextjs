import React from "react";
import type { Metadata } from "next";
import { ArrowDown, Mail, MapPin, MessageCircle, Sparkles } from "lucide-react";
import {
  CAREER_PILLARS,
  HIRING_STEPS,
  LANDMARK_CLIENT_ROSTER,
} from "@/config/careers";
import { LEGAL_CONFIG } from "@/config/legal";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { CareersRoles } from "@/components/careers/CareersRoles";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: {
    absolute: "Careers | Parashar Lighting — Jaipur",
  },
  description:
    "Join Parashar Lighting in Jaipur. Craft architectural chandeliers, bespoke metalwork, and hospitality lighting for landmark hotels, palaces, and residences.",
};

export default function CareersPage() {
  const generalPortfolioMail = `mailto:${LEGAL_CONFIG.inquiryEmail}?subject=${encodeURIComponent(
    `Portfolio Submission — ${LEGAL_CONFIG.brandName} Jaipur`
  )}&body=${encodeURIComponent(
    `Namaste ${LEGAL_CONFIG.brandName} Team,\n\nI would love to share my portfolio and explore opportunities with your Jaipur studio.\n\nName:\nArea of Interest:\nPortfolio / LinkedIn URL:\n`
  )}`;

  const generalWhatsAppHref = buildGeneralWhatsAppUrl(
    `Namaste ${LEGAL_CONFIG.brandName}! I would like to share my portfolio for upcoming roles at your Jaipur studio.`
  );

  return (
    <div>
      {/* 1. Impactful Architectural Hero Band */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:py-24">
          <div className="max-w-3xl space-y-6">
            <Badge variant="secondary" className="gap-1.5 px-4 py-1.5 text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Careers at Parashar Lighting &middot; Jaipur
            </Badge>

            <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Craft light that defines landmark spaces.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              From our Jaipur atelier and engineering workshop, our designers,
              artisans, and project teams create bespoke chandeliers and
              architectural lighting for luxury hotels, heritage palaces, and
              private residences across India and beyond.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button asChild variant="default" size="lg">
                <a href="#open-tracks">
                  Explore Open Tracks
                  <ArrowDown className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={generalPortfolioMail}>
                  <Mail className="h-4 w-4" />
                  Send Portfolio
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Compact Proof Strip */}
        <div className="border-t border-border bg-muted">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 py-4 text-center text-xs font-semibold uppercase tracking-widest text-foreground sm:px-6 sm:text-sm">
            <span>400+ Projects Completed</span>
            <span
              aria-hidden="true"
              className="hidden text-muted-foreground sm:inline"
            >
              |
            </span>
            <span>10M+ Pieces Delivered</span>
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

      {/* 2. Hospitality & Landmark Context Strip */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-md space-y-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Spaces Our Teams Light
              </p>
              <p className="text-sm leading-relaxed text-foreground">
                Contribute to commissions installed inside iconic hospitality
                and architectural landmarks:
              </p>
            </div>
            <div className="flex flex-wrap gap-2 lg:max-w-2xl lg:justify-end">
              {LANDMARK_CLIENT_ROSTER.map((client) => (
                <span
                  key={client}
                  className="inline-flex items-center rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground"
                >
                  {client}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. How We Work Pillars Grid */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
        <div className="mb-10 max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Studio Culture
          </p>
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            How We Work
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            We blend multi-generational Jaipur craftsmanship with disciplined
            architectural engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CAREER_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {pillar.number}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Interactive Roles / Tracks Section */}
      <section
        id="open-tracks"
        className="scroll-mt-24 border-y border-border bg-muted/45 py-16"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mb-8 max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Studio Tracks &amp; Openings
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
              Explore Where You Fit
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Filter by department to explore active studio tracks and rolling
              portfolio openings in Jaipur.
            </p>
          </div>

          <CareersRoles />
        </div>
      </section>

      {/* 5. 4-Step Hiring Process Strip */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
        <div className="mb-10 max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            What to Expect
          </p>
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Our Hiring Process
          </h2>
        </div>

        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HIRING_STEPS.map((item) => (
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

      {/* 6. Bold "Don't See Your Role?" Open Application Band */}
      <section className="mx-auto max-w-[1200px] px-4 pb-16 sm:px-6">
        <div className="rounded-3xl border border-border bg-card p-8 shadow-sm sm:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Open Application
              </p>
              <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                Don&apos;t See Your Role?
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                We are always glad to meet talented lighting designers, CAD
                detailers, metalworkers, glass artisans, and hospitality project
                leads. Share your work and tell us what you&apos;d like to
                build.
              </p>
              <p className="inline-flex items-start gap-2 pt-1 text-xs text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-foreground" />
                <span>{LEGAL_CONFIG.showroomAddress}</span>
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col">
              <Button asChild variant="default" size="lg" className="w-full">
                <a href={generalPortfolioMail}>
                  <Mail className="h-4 w-4" />
                  Email {LEGAL_CONFIG.inquiryEmail}
                </a>
              </Button>
              <Button asChild variant="whatsapp" size="lg" className="w-full">
                <a
                  href={generalWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Message on WhatsApp Business
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
