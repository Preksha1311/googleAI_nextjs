/**
 * Centralized Legal & Policy Configuration for Parashar Lighting.
 *
 * IMPORTANT — OWNER / LEGAL REVIEW REQUIRED BEFORE LAUNCH:
 * Review every "[Update before launch]" field below with your business team
 * or legal counsel before switching the live parasharlighting.com domain.
 */

export const LEGAL_CONFIG = {
  brandName: "Parashar Lighting",
  showroomAddress:
    "SD – 78, Shiv Colony, Shanti Nagar, Jaipur, Rajasthan, India",
  inquiryEmail: "parasharlighting@gmail.com",
  jurisdiction:
    "Jaipur, Rajasthan, India [Update before launch — confirm governing court jurisdiction]",

  // Editable policy tokens — do NOT leave placeholder markers on final launch
  domesticDispatchWindow:
    "[Update before launch — e.g., standard catalog pieces dispatch in 7–14 business days; bespoke & hospitality orders follow the schedule in your written quotation]",
  internationalFreightNote:
    "[Update before launch — e.g., international consignments ship in export-grade wooden crates via air or sea freight; customs duties, import taxes, and local clearance fees are payable by the consignee unless agreed otherwise in writing]",
  transitDamageReportWindow:
    "[Update before launch — e.g., within 48 hours of delivery, accompanied by unboxing photos and video of both the outer crate and fixture]",
  customOrderCancellationNote:
    "[Update before launch — e.g., custom-finished, made-to-order, and hospitality tender fixtures are non-cancellable and non-returnable once fabrication or raw-material allocation begins]",
  warrantyPeriod:
    "[Update before launch — e.g., limited workmanship and electrical component warranty period from invoice date]",
  lastUpdatedDate: "[Update before launch]",
} as const;

export const LEGAL_SIBLING_PAGES = [
  {
    href: "/shipping-policy",
    label: "Shipping & Returns Policy",
    shortLabel: "Shipping & Returns",
  },
  {
    href: "/terms-and-conditions",
    label: "Terms & Conditions",
    shortLabel: "Terms & Conditions",
  },
  {
    href: "/privacy-policy",
    label: "Privacy Policy",
    shortLabel: "Privacy Policy",
  },
] as const;
