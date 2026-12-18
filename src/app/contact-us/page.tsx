import React, { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Clock,
  Compass,
  ExternalLink,
  ImageIcon,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { CONTACT_CONFIG } from "@/config/contact";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { CopyButton } from "@/components/contact/CopyButton";
import { InquiryComposer } from "@/components/contact/InquiryComposer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Us | Parashar Lighting — Jaipur",
  },
  description:
    "Contact Parashar Lighting in Jaipur via WhatsApp Business or email, compose a custom fixture inquiry, or get Google Maps directions to our showroom.",
};

const PRE_INQUIRY_FAQS = [
  {
    id: "custom-sizing",
    question: "Can you customize chandelier dimensions, drop heights, and finishes?",
    answer:
      "Yes. Most catalog silhouettes can be scaled to your ceiling height and room proportions, or fabricated from scratch using architectural drawings. We also offer antique, brushed, matte, and custom patinated finishes along with tailored glass or cloth shades.",
  },
  {
    id: "hospitality-timelines",
    question: "How do hospitality tenders and bulk order timelines work?",
    answer:
      "Share your BOQ or fixture schedule via WhatsApp Business or email. We prepare a written quotation with finish-swatch approval milestones, phased production timelines, and site-ready modular crating schedules tailored to your handover dates.",
  },
  {
    id: "shipping",
    question: "Do you ship across India and internationally?",
    answer:
      "Yes — we coordinate insured domestic road/air freight across India and export-grade timber crating for international shipments.",
    hasShippingLink: true,
  },
  {
    id: "share-drawings",
    question: "How should I share room photos, moodboards, or CAD drawings?",
    answer:
      "Use the Inquiry Composer above to start your message in WhatsApp Business or your email client, then attach your room photographs, PDFs, or DWG/CAD files directly inside WhatsApp or email.",
  },
  {
    id: "showroom-visit",
    question: "Can architects and homeowners visit the Jaipur showroom?",
    answer:
      "Yes. You are welcome to visit Parashar Lighting Showroom at SD – 78, Shiv Colony, Shanti Nagar, Jaipur to inspect metal finishes, crystal quality, and lamp proportions in person. Messaging us ahead on WhatsApp helps us prepare relevant samples for your visit.",
  },
];

export default function ContactUsPage() {
  const directWhatsAppHref = buildGeneralWhatsAppUrl();
  const hasPhone = CONTACT_CONFIG.phone.trim().length > 0;
  const hasStoreImages = CONTACT_CONFIG.storeImages.length > 0;

  return (
    <div className="mx-auto max-w-[1200px] space-y-16 px-4 py-12 sm:px-6 lg:py-16">
      {/* 1. Header + Quick-Contact Cards Row */}
      <section className="space-y-8">
        <header className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Contact &amp; Jaipur Showroom
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Let&apos;s illuminate your space.
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            Reach our Jaipur team directly on WhatsApp Business or email for
            product quotations, custom sizing, hospitality tenders, or showroom
            appointments.
          </p>
          <p className="text-xs text-muted-foreground">
            Typical response window: {CONTACT_CONFIG.responseWindow}
          </p>
        </header>

        <div
          className={
            hasPhone
              ? "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
              : "grid grid-cols-1 gap-5 md:grid-cols-3"
          }
        >
          {/* WhatsApp Business (Primary) */}
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="space-y-2">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--whatsapp)] text-white">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                WhatsApp Business
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Fastest way to share room photos, product links, or custom
                finish questions with our studio.
              </p>
            </div>
            <div className="mt-5">
              <Button asChild variant="whatsapp" size="default" className="w-full">
                <a
                  href={directWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="space-y-2">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-muted text-foreground">
                <Mail className="h-5 w-5" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Email Studio
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Ideal for BOQs, architectural drawings, hospitality tenders, and
                detailed specifications.
              </p>
              <a
                href={`mailto:${CONTACT_CONFIG.email}`}
                className="block break-all pt-1 text-sm font-semibold text-foreground hover:underline"
              >
                {CONTACT_CONFIG.email}
              </a>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button asChild variant="outline" size="sm" className="flex-1">
                <a href={`mailto:${CONTACT_CONFIG.email}`}>Open Email</a>
              </Button>
              <CopyButton text={CONTACT_CONFIG.email} label="Copy Email" />
            </div>
          </div>

          {/* Jaipur Showroom */}
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="space-y-2">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-muted text-foreground">
                <MapPin className="h-5 w-5" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Jaipur Showroom
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {CONTACT_CONFIG.address}
              </p>
              <p className="inline-flex items-center gap-1.5 pt-1 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5 shrink-0" />
                <span>Hours: {CONTACT_CONFIG.visitingHours}</span>
              </p>
            </div>
            <div className="mt-5">
              <Button asChild variant="outline" size="sm" className="w-full">
                <a
                  href={CONTACT_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </Button>
            </div>
          </div>

          {/* Optional Phone Card — renders ONLY if CONTACT_CONFIG.phone is populated */}
          {hasPhone && (
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="space-y-2">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-muted text-foreground">
                  <Phone className="h-5 w-5" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Studio Phone
                </h2>
                <p className="text-sm font-semibold text-foreground">
                  {CONTACT_CONFIG.phone}
                </p>
              </div>
              <div className="mt-5">
                <Button asChild variant="outline" size="sm" className="w-full">
                  <a href={`tel:${CONTACT_CONFIG.phone}`}>Call Studio</a>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. Smart Zero-Backend Inquiry Composer */}
      <section id="inquiry-composer" className="scroll-mt-24">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-border bg-muted p-8 text-sm text-muted-foreground">
              Loading inquiry composer...
            </div>
          }
        >
          <InquiryComposer />
        </Suspense>
      </section>

      {/* 3. Showroom Google Maps Details (NO embedded map / NO iframe) & Store Photos */}
      <section className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Showroom Location &amp; Gallery
          </p>
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Visit {CONTACT_CONFIG.showroomName}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Get turn-by-turn Google Maps directions or preview our Jaipur
            showroom space before you visit.
          </p>
        </div>

        {/* Google Maps Details Card (zero iframe / zero JS map embed) */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="space-y-3 lg:col-span-7">
              <h3 className="font-display text-2xl font-bold text-foreground">
                {CONTACT_CONFIG.showroomName}
              </h3>
              <p className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground sm:text-base">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-foreground" />
                <span>{CONTACT_CONFIG.address}</span>
              </p>

              <dl className="grid grid-cols-1 gap-2 pt-1 text-sm text-muted-foreground sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Visiting Hours
                  </dt>
                  <dd className="mt-0.5 text-foreground">
                    {CONTACT_CONFIG.visitingHours}
                  </dd>
                </div>

                {CONTACT_CONFIG.plusCode && (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Google Plus Code
                    </dt>
                    <dd className="mt-0.5 text-foreground">
                      {CONTACT_CONFIG.plusCode}
                    </dd>
                  </div>
                )}

                {CONTACT_CONFIG.landmark && (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Landmark
                    </dt>
                    <dd className="mt-0.5 text-foreground">
                      {CONTACT_CONFIG.landmark}
                    </dd>
                  </div>
                )}

                {CONTACT_CONFIG.parkingNote && (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Parking
                    </dt>
                    <dd className="mt-0.5 text-foreground">
                      {CONTACT_CONFIG.parkingNote}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <CopyButton
                text={CONTACT_CONFIG.address}
                label="Copy Address"
                copiedLabel="Address Copied!"
                className="min-h-[44px] px-4 text-sm"
              />
              <Button asChild variant="outline" size="default">
                <a
                  href={CONTACT_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open in Google Maps
                </a>
              </Button>
              <Button asChild variant="default" size="default">
                <a
                  href={CONTACT_CONFIG.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Compass className="h-4 w-4" />
                  Get Directions
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Store Images Gallery (1 col mobile, 2 cols tablet, 3 cols laptop) */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hasStoreImages
            ? CONTACT_CONFIG.storeImages.map((img) => (
                <figure
                  key={img.src}
                  className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-muted">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="border-t border-border px-4 py-3 text-sm font-medium text-foreground">
                    {img.caption}
                  </figcaption>
                </figure>
              ))
            : CONTACT_CONFIG.placeholderFrames.map((frame) => (
                <div
                  key={frame.label}
                  className="flex flex-col overflow-hidden rounded-2xl border border-dashed border-input bg-card shadow-sm"
                >
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-muted/60 p-6 text-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground">
                      <ImageIcon className="h-5 w-5" />
                    </div>
                    <p className="font-display text-xl font-semibold text-foreground">
                      {frame.label}
                    </p>
                    <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
                      Add showroom photo in{" "}
                      <code className="rounded bg-background px-1.5 py-0.5 text-[11px] text-foreground">
                        src/config/contact.ts
                      </code>{" "}
                      (<code>public/images/showroom/</code>)
                    </p>
                  </div>
                  <div className="border-t border-border bg-card px-4 py-3 text-xs text-muted-foreground">
                    {frame.detail}
                  </div>
                </div>
              ))}
        </div>
      </section>

      {/* 4. Compact Pre-Inquiry FAQ */}
      <section className="max-w-3xl space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Before You Reach Out
          </p>
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <Accordion
          type="single"
          collapsible
          className="rounded-2xl border border-border bg-card px-5 shadow-sm sm:px-6"
        >
          {PRE_INQUIRY_FAQS.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id}>
              <AccordionTrigger className="py-4 text-left text-sm font-semibold text-foreground sm:text-base">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                <p>{faq.answer}</p>
                {faq.hasShippingLink && (
                  <p className="mt-2">
                    <Link
                      href="/shipping-policy"
                      className="font-semibold text-foreground underline"
                    >
                      Read our Shipping &amp; Returns Policy &rarr;
                    </Link>
                  </p>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
