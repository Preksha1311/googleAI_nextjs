import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import {
  INSTAGRAM_URL,
  buildGeneralWhatsAppUrl,
} from "@/lib/whatsapp";

/**
 * Legal & Company links.
 * NOTE: Review all "[Update before launch]" policy fields in src/config/legal.ts
 * with the owner / legal counsel before switching the live parasharlighting.com domain.
 */
const LEGAL_COMPANY_LINKS = [
  { href: "/about-us", label: "About Us" },
  { href: "/contact-us", label: "Contact Us" },
  { href: "/contact-us?type=custom", label: "Custom Request" },
  { href: "/careers", label: "Careers" },
  { href: "/shipping-policy", label: "Shipping & Returns Policy" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
];

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function SiteFooter() {
  const whatsappHref = buildGeneralWhatsAppUrl();

  return (
    <footer className="border-t border-border bg-[var(--footer-bg)] text-[var(--footer-foreground)]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {/* Brand & Showroom */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo-mark.svg"
              alt=""
              className="h-8 w-8 rounded-lg border border-border"
            />
            <span className="font-display text-2xl font-bold text-[var(--footer-foreground)]">
              Parashar Lighting
            </span>
          </div>
          <p className="text-sm leading-relaxed text-[var(--footer-muted)]">
            Bespoke chandeliers, handcrafted wall and table lamps, and
            architectural lighting crafted in Jaipur for hospitality and
            residential spaces.
          </p>
          <div className="space-y-2 pt-1 text-sm text-[var(--footer-muted)]">
            <a
              href="mailto:parasharlighting@gmail.com"
              className="flex items-start gap-2 text-[var(--footer-foreground)] hover:underline"
            >
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--footer-foreground)]" />
              <span>parasharlighting@gmail.com</span>
            </a>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--footer-foreground)]" />
              <span>
                SD &ndash; 78, Shiv Colony, Shanti Nagar, Jaipur, Rajasthan,
                India
              </span>
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h2 className="font-display text-lg font-semibold text-[var(--footer-foreground)]">
            Navigation
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[var(--footer-muted)]">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-[var(--footer-foreground)] hover:underline"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/products"
                className="transition-colors hover:text-[var(--footer-foreground)] hover:underline"
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                href="/collections"
                className="transition-colors hover:text-[var(--footer-foreground)] hover:underline"
              >
                Collections
              </Link>
            </li>
            <li>
              <a
                href="/projects"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[var(--footer-foreground)] hover:underline"
              >
                Projects
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
            <li>
              <Link
                href="/stories"
                className="transition-colors hover:text-[var(--footer-foreground)] hover:underline"
              >
                Stories
              </Link>
            </li>
            <li>
              <Link
                href="/board"
                className="transition-colors hover:text-[var(--footer-foreground)] hover:underline"
              >
                Inquiry Board
              </Link>
            </li>
          </ul>
        </div>

        {/* Legal & Company */}
        <div>
          <h2 className="font-display text-lg font-semibold text-[var(--footer-foreground)]">
            Legal &amp; Company
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[var(--footer-muted)]">
            {LEGAL_COMPANY_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-[var(--footer-foreground)] hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Connect: WhatsApp, Instagram, Email */}
        <div>
          <h2 className="font-display text-lg font-semibold text-[var(--footer-foreground)]">
            Connect
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--footer-muted)]">
            Custom finishes, hospitality tenders, or bespoke fixture drawings?
            Reach our Jaipur studio directly.
          </p>
          <div className="mt-4 flex flex-col gap-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[var(--whatsapp)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--whatsapp-hover)] active:bg-[var(--whatsapp-hover)]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              Chat on WhatsApp Business
            </a>

            <div className="flex flex-wrap items-center gap-2">
              {INSTAGRAM_URL && (
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-input bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0" />
                  <span>Instagram</span>
                </a>
              )}
              <a
                href="mailto:parasharlighting@gmail.com"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-input bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span>Email Studio</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border px-4 py-5 text-center text-xs text-[var(--footer-muted)]">
        &copy; 2026 Parashar Lighting. All rights reserved.
      </div>
    </footer>
  );
}
