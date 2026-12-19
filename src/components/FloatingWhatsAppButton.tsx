"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import {
  SHOW_FLOATING_WHATSAPP,
  buildGeneralWhatsAppUrl,
} from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

export function FloatingWhatsAppButton() {
  if (!SHOW_FLOATING_WHATSAPP) {
    return null;
  }

  const href = buildGeneralWhatsAppUrl();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackEvent("whatsapp_inquiry_click", { source: "floating_cta" })
      }
      aria-label="Chat with Parashar Lighting on WhatsApp Business"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-[var(--whatsapp)] px-4 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[var(--whatsapp-hover)] active:bg-[var(--whatsapp-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
