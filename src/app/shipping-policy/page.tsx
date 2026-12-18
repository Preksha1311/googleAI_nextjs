import React from "react";
import type { Metadata } from "next";
import { LEGAL_CONFIG } from "@/config/legal";
import {
  LegalPageLayout,
  type LegalSectionItem,
} from "@/components/legal/LegalPageLayout";

export const metadata: Metadata = {
  title: "Shipping & Returns Policy",
  description:
    "Dispatch timelines, export-grade crating, domestic & international shipping, transit damage claims, and returns policy for Parashar Lighting.",
};

const SECTIONS: LegalSectionItem[] = [
  {
    id: "made-to-order-dispatch",
    title: "Made-to-Order & Dispatch Timelines",
    content: (
      <>
        <p>
          Many {LEGAL_CONFIG.brandName} chandeliers, wall sconces, and table
          lamps are handcrafted in small batches or fabricated to project
          specifications at our Jaipur atelier.
        </p>
        <p>
          <strong className="text-foreground">Dispatch window:</strong>{" "}
          {LEGAL_CONFIG.domesticDispatchWindow}
        </p>
        <p>
          Estimated production and dispatch dates are confirmed in writing on
          your proforma quotation once specifications, finishes, and electrical
          standards are approved.
        </p>
      </>
    ),
  },
  {
    id: "packaging-crating",
    title: "Packaging & Crating",
    content: (
      <>
        <p>
          Hand-blown glass, crystal drops, patinated metalwork, and multi-tier
          chandeliers require specialized protective packaging. Every fixture is
          individually foam-wrapped, cushioned, and boxed or timber-crated based
          on weight, dimensions, and transit mode.
        </p>
        <p>
          For large architectural chandeliers and hospitality tenders, fixtures
          may ship in modular sub-assemblies with clear component labeling to
          ensure safe transit and straightforward on-site assembly.
        </p>
      </>
    ),
  },
  {
    id: "domestic-shipping",
    title: "Domestic Shipping (India)",
    content: (
      <>
        <p>
          We coordinate insured road and air freight across India for
          residential, boutique, and hospitality deliveries. Freight charges,
          transit insurance options, and unloading responsibilities (such as
          curbside vs. site-gate delivery) are itemized in your written quote
          before dispatch.
        </p>
        <p>
          Tracking details and transporter documentation are shared via email or
          WhatsApp Business once your consignment leaves our Jaipur workshop.
        </p>
      </>
    ),
  },
  {
    id: "international-shipping",
    title: "International Shipping & Customs / Duties",
    content: (
      <>
        <p>{LEGAL_CONFIG.internationalFreightNote}</p>
        <p>
          Please confirm destination voltage, plug/wiring standards, and
          required import documentation (commercial invoice, packing list,
          fumigation/ISPM-15 crate certificates where applicable) when placing
          your inquiry.
        </p>
      </>
    ),
  },
  {
    id: "transit-damage-claims",
    title: "Transit Damage Inspection & Claims",
    content: (
      <>
        <p>
          Please inspect the outer packaging upon delivery and note any visible
          crate damage on the carrier receipt before signing.
        </p>
        <p>
          <strong className="text-foreground">Reporting window:</strong>{" "}
          {LEGAL_CONFIG.transitDamageReportWindow}
        </p>
        <p>
          To help us arrange replacement glass, spare components, or a carrier
          claim promptly, share clear unboxing photos and a short video via
          WhatsApp Business or email at{" "}
          <a
            href={`mailto:${LEGAL_CONFIG.inquiryEmail}`}
            className="font-medium text-foreground underline"
          >
            {LEGAL_CONFIG.inquiryEmail}
          </a>
          , referencing your quotation or invoice number.
        </p>
      </>
    ),
  },
  {
    id: "returns-exchanges-cancellations",
    title: "Returns, Exchanges & Cancellations",
    content: (
      <>
        <p>
          <strong className="text-foreground">Standard catalog items:</strong>{" "}
          Eligibility for returns, exchanges, or order modifications prior to
          dispatch is governed by the written terms stated on your approved
          quotation/invoice. Returned items must be unused, uninstalled, and
          packed in their original protective packaging.
        </p>
        <p>
          <strong className="text-foreground">
            Custom, bespoke &amp; hospitality orders:
          </strong>{" "}
          {LEGAL_CONFIG.customOrderCancellationNote}
        </p>
        <p>
          <strong className="text-foreground">Warranty coverage:</strong>{" "}
          {LEGAL_CONFIG.warrantyPeriod}
        </p>
      </>
    ),
  },
  {
    id: "shipping-contact",
    title: "Contact",
    content: (
      <p>
        For freight estimates, export crating specifications, or post-delivery
        support, contact {LEGAL_CONFIG.brandName} at{" "}
        <a
          href={`mailto:${LEGAL_CONFIG.inquiryEmail}`}
          className="font-medium text-foreground underline"
        >
          {LEGAL_CONFIG.inquiryEmail}
        </a>{" "}
        or visit our showroom at {LEGAL_CONFIG.showroomAddress}.
      </p>
    ),
  },
];

export default function ShippingPolicyPage() {
  return (
    <LegalPageLayout
      currentPath="/shipping-policy"
      title="Shipping & Returns Policy"
      summary="How Parashar Lighting crates, dispatches, and supports handcrafted chandeliers, lamps, and custom architectural fixtures across India and internationally."
      sections={SECTIONS}
    />
  );
}
