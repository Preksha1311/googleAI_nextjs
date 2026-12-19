"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  Check,
  ClipboardList,
  Copy,
  Mail,
  MessageCircle,
} from "lucide-react";
import { CONTACT_CONFIG } from "@/config/contact";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useBoardStore } from "@/store/board";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

const INQUIRY_TYPES = [
  { key: "residential", label: "Residential" },
  { key: "hospitality", label: "Hospitality / Trade" },
  { key: "custom", label: "Custom Fixture" },
  { key: "bulk", label: "Bulk Order" },
  { key: "general", label: "General" },
] as const;

type InquiryTypeKey = (typeof INQUIRY_TYPES)[number]["key"];

const WHATSAPP_SAFE_LIMIT = 1800;

export function InquiryComposer() {
  const searchParams = useSearchParams();
  const boardItems = useBoardStore((s) => s.items);

  const [mounted, setMounted] = useState(false);
  const [selectedType, setSelectedType] =
    useState<InquiryTypeKey>("residential");
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [details, setDetails] = useState("");
  const [includeBoard, setIncludeBoard] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Read ?type= query param on mount (e.g., /contact-us?type=custom)
  useEffect(() => {
    const raw = (searchParams.get("type") || "").trim().toLowerCase();
    const match = INQUIRY_TYPES.find((t) => t.key === raw);
    if (match) {
      setSelectedType(match.key);
    }
  }, [searchParams]);

  const savedBoardCount = mounted ? boardItems.length : 0;

  const selectedTypeLabel =
    INQUIRY_TYPES.find((t) => t.key === selectedType)?.label || "General";

  const composedMessage = useMemo(() => {
    const lines = [
      "Namaste Parashar Lighting!",
      `Inquiry Type: ${selectedTypeLabel}`,
    ];
    if (name.trim()) lines.push(`Name: ${name.trim()}`);
    if (location.trim()) lines.push(`City / Country: ${location.trim()}`);
    if (details.trim()) {
      lines.push("", "Project Details / Timeline:", details.trim());
    }

    if (mounted && includeBoard && boardItems.length > 0) {
      lines.push("", "Shortlisted Inquiry Board Items:");
      boardItems.forEach((item, idx) => {
        const variant = item.variantLabel ? ` (${item.variantLabel})` : "";
        const sku = item.sku ? ` [SKU: ${item.sku}]` : "";
        lines.push(`${idx + 1}. ${item.name}${variant}${sku} × ${item.quantity}`);
      });
    }

    lines.push("", "Looking forward to pricing, lead time, and finish options.");
    return lines.join("\n");
  }, [selectedTypeLabel, name, location, details, mounted, includeBoard, boardItems]);

  const isLongForWhatsApp = composedMessage.length > WHATSAPP_SAFE_LIMIT;
  const whatsappMessage = isLongForWhatsApp
    ? `${composedMessage.slice(0, WHATSAPP_SAFE_LIMIT - 60)}\n\n[Truncated for WhatsApp URL length — full details available via email]`
    : composedMessage;

  const whatsappHref = buildGeneralWhatsAppUrl(whatsappMessage);
  const mailHref = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(
    `${selectedTypeLabel} Inquiry — Parashar Lighting`
  )}&body=${encodeURIComponent(composedMessage)}`;

  async function handleCopyMessage() {
    try {
      await navigator.clipboard.writeText(composedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = composedMessage;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <div className="space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Zero-Backend Inquiry Composer
        </p>
        <h2 className="font-display text-3xl font-bold text-foreground">
          Prepare Your Studio Message
        </h2>
        <p className="text-sm text-muted-foreground">
          Compose your inquiry once and open it directly in WhatsApp Business or
          your email app — nothing is stored on our servers.
        </p>
      </div>

      {/* Inquiry-type pills */}
      <div className="mt-6 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Inquiry Type
        </p>
        <div
          role="radiogroup"
          aria-label="Select inquiry type"
          className="flex flex-wrap gap-2"
        >
          {INQUIRY_TYPES.map((type) => {
            const active = selectedType === type.key;
            return (
              <button
                key={type.key}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSelectedType(type.key)}
                className={cn(
                  "inline-flex min-h-[40px] items-center rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-background text-foreground hover:bg-muted"
                )}
              >
                {type.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Input fields */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="inquiry-name"
            className="block text-xs font-semibold uppercase tracking-wider text-foreground"
          >
            Your Name
          </label>
          <input
            id="inquiry-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Aarav Mehta / Studio Name"
            className="min-h-[44px] w-full rounded-lg border border-input bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="inquiry-location"
            className="block text-xs font-semibold uppercase tracking-wider text-foreground"
          >
            City / Country
          </label>
          <input
            id="inquiry-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Jaipur, India or Dubai, UAE"
            className="min-h-[44px] w-full rounded-lg border border-input bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
      </div>

      <div className="mt-4 space-y-1.5">
        <label
          htmlFor="inquiry-details"
          className="block text-xs font-semibold uppercase tracking-wider text-foreground"
        >
          Project Details / Timeline
        </label>
        <textarea
          id="inquiry-details"
          rows={4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Share room type, approximate dimensions, finish preferences, quantity, or target delivery month..."
          className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <p className="text-xs text-muted-foreground">
          Tip: You can attach room photographs, BOQs, or CAD drawings directly
          inside WhatsApp or your email reply. Please do not enter passwords or
          sensitive payment details here.
        </p>
      </div>

      {/* Optional Zustand Inquiry Board Integration */}
      {savedBoardCount > 0 && (
        <div className="mt-5 rounded-xl border border-border bg-muted/70 p-4">
          <label
            htmlFor="include-board-items"
            className="flex cursor-pointer items-start gap-3 text-sm text-foreground"
          >
            <Checkbox
              id="include-board-items"
              checked={includeBoard}
              onCheckedChange={(checked) => setIncludeBoard(checked === true)}
              className="mt-0.5"
            />
            <span className="flex items-center gap-2 font-medium">
              <ClipboardList className="h-4 w-4 shrink-0 text-foreground" />
              Include my {savedBoardCount} Inquiry Board item
              {savedBoardCount === 1 ? "" : "s"} in this message
            </span>
          </label>
        </div>
      )}

      {/* ~1,800-char WhatsApp truncation warning */}
      {isLongForWhatsApp && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-border bg-muted p-3.5 text-xs text-foreground"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-foreground" />
          <p>
            Your message exceeds {WHATSAPP_SAFE_LIMIT} characters. The WhatsApp
            link will automatically trim the end to stay URL-safe — use{" "}
            <strong>Open in Email</strong> or <strong>Copy Message</strong> to
            send the full text without truncation.
          </p>
        </div>
      )}

      {/* 3 Zero-Backend Actions */}
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild variant="whatsapp" size="lg">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_inquiry_click", {
                source: "contact_page",
                inquiry_type: selectedType,
              })
            }
          >
            <MessageCircle className="h-4 w-4" />
            Send on WhatsApp Business
          </a>
        </Button>

        <Button asChild variant="default" size="lg">
          <a
            href={mailHref}
            onClick={() =>
              trackEvent("email_inquiry_click", {
                source: "contact_page",
                inquiry_type: selectedType,
              })
            }
          >
            <Mail className="h-4 w-4" />
            Open in Email
          </a>
        </Button>

        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={handleCopyMessage}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-[var(--whatsapp)]" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copy Message
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
