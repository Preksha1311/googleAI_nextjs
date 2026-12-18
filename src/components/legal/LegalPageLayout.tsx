import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Mail, MessageCircle } from "lucide-react";
import { LEGAL_CONFIG, LEGAL_SIBLING_PAGES } from "@/config/legal";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { Badge } from "@/components/ui/badge";

export interface LegalSectionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface LegalPageLayoutProps {
  currentPath: "/shipping-policy" | "/terms-and-conditions" | "/privacy-policy";
  eyebrow?: string;
  title: string;
  summary: string;
  sections: LegalSectionItem[];
}

export function LegalPageLayout({
  currentPath,
  eyebrow = "Policies & Legal",
  title,
  summary,
  sections,
}: LegalPageLayoutProps) {
  const whatsappHref = buildGeneralWhatsAppUrl(
    `Namaste ${LEGAL_CONFIG.brandName}! I have a question regarding your ${title}.`
  );

  const siblingPages = LEGAL_SIBLING_PAGES.filter(
    (page) => page.href !== currentPath
  );

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16">
      {/* Header */}
      <header className="mb-10 max-w-3xl space-y-4 border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {eyebrow}
        </p>
        <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
          {summary}
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Badge variant="secondary" className="px-3.5 py-1 text-xs">
            Last Updated: {LEGAL_CONFIG.lastUpdatedDate}
          </Badge>
          <span className="text-xs text-muted-foreground">
            {LEGAL_CONFIG.brandName} &middot; Jaipur, India
          </span>
        </div>
      </header>

      {/* Mobile & Tablet (<lg) collapsible section jump menu */}
      <div className="mb-8 lg:hidden">
        <details className="group rounded-2xl border border-border bg-card">
          <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold text-foreground">
            <span>Jump to a section ({sections.length})</span>
            <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <nav
            aria-label="Policy sections"
            className="border-t border-border px-4 py-3"
          >
            <ul className="space-y-1">
              {sections.map((section, idx) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="flex min-h-[38px] items-center gap-2 rounded-lg px-2 py-1 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <span className="text-xs font-semibold text-muted-foreground">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{section.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      </div>

      {/* Main Editorial Grid: Sticky TOC (lg+) + Readable Prose */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <aside className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-24 space-y-6">
            <nav
              aria-label="Table of contents"
              className="rounded-2xl border border-border bg-card p-5 shadow-sm"
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                On This Page
              </p>
              <ul className="space-y-1.5">
                {sections.map((section, idx) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex items-start gap-2.5 rounded-lg px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      <span className="mt-0.5 text-xs font-semibold text-muted-foreground">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-snug">{section.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Related Policies */}
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Related Policies
              </p>
              <ul className="space-y-2">
                {siblingPages.map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      className="flex items-center justify-between rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                    >
                      <span>{page.label}</span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        {/* Prose Column */}
        <div className="min-w-0 lg:col-span-8">
          <div className="max-w-3xl divide-y divide-border">
            {sections.map((section, idx) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 py-8 first:pt-0"
              >
                <div className="mb-3 flex items-baseline gap-3">
                  <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                    {section.title}
                  </h2>
                </div>
                <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {section.content}
                </div>
              </section>
            ))}
          </div>

          {/* Mobile sibling cross-links */}
          <div className="mt-10 rounded-2xl border border-border bg-card p-5 lg:hidden">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Related Policies
            </p>
            <div className="flex flex-col gap-2">
              {siblingPages.map((page) => (
                <Link
                  key={page.href}
                  href={page.href}
                  className="flex min-h-[44px] items-center justify-between rounded-lg border border-border bg-background px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <span>{page.label}</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              ))}
            </div>
          </div>

          {/* Compact Contact Box */}
          <div className="mt-10 max-w-3xl rounded-2xl border border-border bg-muted p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-foreground">
              Questions about this policy?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Reach our Jaipur studio directly for clarifications on trade
              quotations, crating, dispatch timelines, or data requests.
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              {LEGAL_CONFIG.brandName} &middot; {LEGAL_CONFIG.showroomAddress}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`mailto:${LEGAL_CONFIG.inquiryEmail}?subject=${encodeURIComponent(
                  `Question regarding ${title}`
                )}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-input bg-card px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-background"
              >
                <Mail className="h-4 w-4 shrink-0" />
                {LEGAL_CONFIG.inquiryEmail}
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--whatsapp)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--whatsapp-hover)]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                Chat on WhatsApp Business
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
