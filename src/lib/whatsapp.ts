import { WHATSAPP_NUMBER } from "@/lib/cms";

export const INSTAGRAM_URL = (
  process.env.NEXT_PUBLIC_INSTAGRAM_URL || ""
).trim();

export const SHOW_FLOATING_WHATSAPP =
  (process.env.NEXT_PUBLIC_SHOW_FLOATING_WHATSAPP || "true").toLowerCase() !==
  "false";

export function buildGeneralWhatsAppUrl(
  message = "Namaste Parashar Lighting! I have a question about your architectural and bespoke lighting collections."
): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
