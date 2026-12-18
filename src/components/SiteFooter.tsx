import React from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/cms";

export function SiteFooter() {
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Namaste Parashar Handicrafts! I have a question about your handcrafted lighting and decor."
  )}`;

  return (
    <footer className="dark-section border-t border-[#382C23] bg-[#1E1813] text-[#FAF6F0]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <img src="/logo-mark.svg" alt="" className="h-8 w-8" />
            <span className="font-display text-2xl font-bold">
              Parashar Handicrafts
            </span>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#D8CEC0]">
            Artisan wall lamps, sculptural table lamps, and architectural
            lighting crafted for hospitality and residential spaces.
          </p>
        </div>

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

        <div>
          <h2 className="font-display text-lg font-semibold text-[#E8B968]">
            Trade &amp; Inquiries
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#D8CEC0]">
            Custom finishes, architectural specifications, or bulk project
            orders? Message us directly on WhatsApp Business.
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
        &copy; {new Date().getFullYear()} Parashar Handicrafts. All rights
        reserved.
      </div>
    </footer>
  );
}
