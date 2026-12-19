"use client";

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      params?: Record<string, string | number | boolean | undefined>
    ) => void;
  }
}

export type AnalyticsEventName =
  | "add_to_inquiry_board"
  | "whatsapp_inquiry_click"
  | "email_inquiry_click";

/**
 * Non-blocking Google Analytics 4 event helper.
 * Safely no-ops on SSR or when NEXT_PUBLIC_GA_MEASUREMENT_ID is not configured.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean | undefined>
): void {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", eventName, params);
  } catch {
    // Never block user navigation or UI actions
  }
}
