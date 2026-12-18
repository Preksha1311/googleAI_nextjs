import React from "react";
import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/cms";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Company & Policies",
  description:
    "About Parashar Lighting, Jaipur showroom contact details, custom lighting requests, careers, shipping policy, privacy policy, and terms.",
};

export default function CompanyPage() {
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Namaste Parashar Lighting! I would like to discuss a custom lighting request."
  )}`;

  return (
    <div className="mx-auto max-w-4xl space-y-12 px-4 py-12 sm:px-6">
      <header className="space-y-2 border-b border-[var(--color-border)] pb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
          Parashar Lighting
        </p>
        <h1 className="font-display text-4xl font-bold text-[var(--color-text)] sm:text-5xl">
          Company &amp; Policies
        </h1>
      </header>

      <section id="about" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-3xl font-semibold text-[var(--color-text)]">
          About Us
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-muted)]">
          Based in Jaipur, Rajasthan, Parashar Lighting designs and manufactures
          architectural chandeliers, wall lamps, table lamps, and bespoke metal
          fixtures for luxury hospitality properties, heritage palaces, and
          residences across India and worldwide.
        </p>
      </section>

      <section id="contact" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-3xl font-semibold text-[var(--color-text)]">
          Contact Us
        </h2>
        <div className="space-y-2 text-sm text-[var(--color-muted)]">
          <p className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-[var(--color-primary)]" />
            <a
              href="mailto:parasharlighting@gmail.com"
              className="font-medium text-[var(--color-primary)] hover:underline"
            >
              parasharlighting@gmail.com
            </a>
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
            <span>
              SD &ndash; 78, Shiv Colony, Shanti Nagar, Jaipur, Rajasthan, India
            </span>
          </p>
        </div>
      </section>

      <section id="custom-request" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-3xl font-semibold text-[var(--color-text)]">
          Custom Request
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-muted)]">
          Share CAD drawings, finish palettes, or architectural references with
          our team for made-to-order fixtures and hospitality BOQs.
        </p>
        <Button asChild variant="whatsapp">
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-4 w-4" />
            Send Custom Request on WhatsApp
          </a>
        </Button>
      </section>

      <section id="careers" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-3xl font-semibold text-[var(--color-text)]">
          Careers
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-muted)]">
          We welcome lighting designers, metalcraft artisans, and project
          coordinators. Send your portfolio or resume to{" "}
          <a
            href="mailto:parasharlighting@gmail.com"
            className="font-medium text-[var(--color-primary)] hover:underline"
          >
            parasharlighting@gmail.com
          </a>
          .
        </p>
      </section>

      <section id="shipping-policy" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-3xl font-semibold text-[var(--color-text)]">
          Shipping Policy
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-muted)]">
          All fixtures are custom-crated and dispatched across India and
          internationally via insured freight partners. Lead times and crating
          details are confirmed with every project quotation.
        </p>
      </section>

      <section id="privacy-policy" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-3xl font-semibold text-[var(--color-text)]">
          Privacy Policy
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-muted)]">
          Inquiry Board selections are stored locally in your browser. Contact
          details shared via email or WhatsApp are used solely to fulfill your
          lighting inquiry and order communication.
        </p>
      </section>

      <section id="terms" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-3xl font-semibold text-[var(--color-text)]">
          Terms &amp; Conditions
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-muted)]">
          Because our lighting pieces are handcrafted to order, minor natural
          variations in metal patina and hand-blown glass are part of each
          piece&apos;s character. Final specifications, lead times, and payment
          milestones are confirmed in writing on your quotation.
        </p>
      </section>
    </div>
  );
}
