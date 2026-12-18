import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/cms";

const LEGAL_COMPANY_LINKS = [
  { href: "/company#about", label: "About Us" },
  { href: "/company#contact", label: "Contact Us" },
  { href: "/company#custom-request", label: "Custom Request" },
  { href: "/company#careers", label: "Careers" },
  { href: "/company#shipping-policy", label: "Shipping Policy" },
  { href: "/company#privacy-policy", label: "Privacy Policy" },
  { href: "/company#terms", label: "Terms & Conditions" },
];

export function SiteFooter() {
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Namaste Parashar Lighting! I have a question about your architectural and bespoke lighting collections."
  )}`;

  return (
    <footer className="dark-section border-t border-[#382C23] bg-[#1E1813] text-[#FAF6F0]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {/* Brand & Showroom */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <img src="/logo-mark.svg" alt="" className="h-8 w-8" />
            <span className="font-display text-2xl font-bold">
              Parashar Lighting
            </span>
          </div>
          <p className="text-sm leading-relaxed text-[#D8CEC0]">
            Bespoke chandeliers, handcrafted wall and table lamps, and
            architectural lighting crafted in Jaipur for hospitality and
            residential spaces.
          </p>
          <div className="space-y-2 pt-1 text-sm text-[#D8CEC0]">
            <a
              href="mailto:parasharlighting@gmail.com"
              className="flex items-start gap-2 hover:text-white hover:underline"
            >
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E8B968]" />
              <span>parasharlighting@gmail.com</span>
            </a>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E8B968]" />
              <span>
                SD &ndash; 78, Shiv Colony, Shanti Nagar, Jaipur, Rajasthan,
                India
              </span>
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h2 className="font-display text-lg font-semibold text-[#E8B968]">
            Navigation
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[#D8CEC0]">
            <li>
              <Link href="/" className="hover:text-white hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/category"
                className="hover:text-white hover:underline"
              >
                Category
              </Link>
            </li>
            <li>
              <Link
                href="/products"
                className="hover:text-white hover:underline"
              >
                Products
              </Link>
            </li>
            <li>
              <a
                href="/projects"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white hover:underline"
              >
                Projects
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
            <li>
              <Link href="/stories" className="hover:text-white hover:underline">
                Stories
              </Link>
            </li>
            <li>
              <Link href="/board" className="hover:text-white hover:underline">
                Inquiry Board
              </Link>
            </li>
          </ul>
        </div>

        {/* Legal & Company */}
        <div>
          <h2 className="font-display text-lg font-semibold text-[#E8B968]">
            Legal &amp; Company
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[#D8CEC0]">
            {LEGAL_COMPANY_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="hover:text-white hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Trade & WhatsApp */}
        <div>
          <h2 className="font-display text-lg font-semibold text-[#E8B968]">
            Trade &amp; Inquiries
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#D8CEC0]">
            Custom finishes, hospitality tenders, or bespoke fixture drawings?
            Message our Jaipur studio directly on WhatsApp Business.
          </p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1E6B47] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#175538]"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp Business
          </a>
        </div>
      </div>

      <div className="border-t border-[#382C23] px-4 py-5 text-center text-xs text-[#C4B8A8]">
        &copy; 2026 Parashar Lighting. All rights reserved.
      </div>
    </footer>
  );
}
