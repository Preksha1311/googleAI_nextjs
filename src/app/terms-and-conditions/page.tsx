import React from "react";
import type { Metadata } from "next";
import { LEGAL_CONFIG } from "@/config/legal";
import {
  LegalPageLayout,
  type LegalSectionItem,
} from "@/components/legal/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms governing catalog browsing, Inquiry Board quote requests, handcrafted lighting tolerances, custom hospitality orders, and intellectual property for Parashar Lighting.",
};

const SECTIONS: LegalSectionItem[] = [
  {
    id: "catalog-quote-inquiries",
    title: "Catalog & Quote-Based Inquiries",
    content: (
      <>
        <p>
          This website serves as a digital catalog and specification showcase
          for {LEGAL_CONFIG.brandName}. Adding fixtures to the{" "}
          <strong className="text-foreground">Inquiry Board</strong> or sending
          a message via WhatsApp Business or email submits a non-binding inquiry
          or quotation request — it does not constitute a binding instant
          purchase, order confirmation, or online payment transaction.
        </p>
        <p>
          An order is confirmed only after we issue a formal written quotation /
          proforma invoice and receive written approval and agreed advance
          payment under the terms specified on that document.
        </p>
      </>
    ),
  },
  {
    id: "handcrafted-variations",
    title: "Product Specifications & Handcrafted Variations",
    content: (
      <>
        <p>
          Our lighting fixtures are handcrafted by skilled artisans using cast
          metal, hand-patinated finishes, mouth-blown glass, crystal, and
          natural materials. Subtle variations in patina tone, surface texture,
          crystal clarity, wood grain, and hand-finished dimensions are inherent
          hallmarks of artisanal work rather than defects.
        </p>
        <p>
          Screen photography and lighting conditions may slightly alter
          perceived finish tones. Physical finish swatches or shop drawings can
          be requested prior to fabrication.
        </p>
      </>
    ),
  },
  {
    id: "custom-hospitality-orders",
    title: "Custom & Hospitality Orders",
    content: (
      <>
        <p>
          For bespoke fixtures, hospitality tenders, and architectural
          commissions, fabrication begins only after written sign-off on
          dimensions, finish swatches, canopy/suspension details, lamping
          specifications, and delivery schedules.
        </p>
        <p>
          {LEGAL_CONFIG.customOrderCancellationNote} Any post-approval design or
          dimension revisions may affect lead time and pricing.
        </p>
      </>
    ),
  },
  {
    id: "pricing-taxes-quotations",
    title: "Pricing, Taxes & Quotations",
    content: (
      <>
        <p>
          Indicative prices displayed on the catalog (where shown) are subject
          to change without prior notice based on raw material costs,
          customization, finish selection, and order volume.
        </p>
        <p>
          Applicable GST or export taxes, specialized crating, freight, transit
          insurance, and on-site installation/commissioning (if requested) are
          detailed separately in your formal quotation.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    content: (
      <p>
        All original fixture designs, CAD drawings, product photography,
        editorial copy, logos, and brand marks published on this site are the
        intellectual property of {LEGAL_CONFIG.brandName} or used with
        permission. They may not be reproduced, redistributed, or used
        commercially to manufacture competing products without our prior written
        consent.
      </p>
    ),
  },
  {
    id: "third-party-services",
    title: "Third-Party Services",
    content: (
      <p>
        When you choose to initiate an inquiry via WhatsApp Business, email, or
        external social links, those communications take place on third-party
        platforms governed by their respective terms of service and privacy
        policies. {LEGAL_CONFIG.brandName} is not responsible for the
        availability or policies of external service providers.
      </p>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    content: (
      <>
        <p>
          All electrical installations should be carried out by a licensed
          electrician in accordance with local electrical codes and structural
          ceiling load requirements. {LEGAL_CONFIG.brandName} is not liable
          for injury, property damage, or fixture failure resulting from
          improper installation, incompatible dimmers/bulbs, or unauthorized
          modification.
        </p>
        <p>
          To the maximum extent permitted by applicable law, our aggregate
          liability for any claim relating to a supplied fixture shall not
          exceed the invoiced value of the specific item in question.
        </p>
      </>
    ),
  },
  {
    id: "governing-law",
    title: "Governing Law & Jurisdiction",
    content: (
      <p>
        These Terms &amp; Conditions are governed by the laws of India. Any
        disputes arising out of or relating to this website or inquiries placed
        through it shall be subject to the jurisdiction of courts at{" "}
        <strong className="text-foreground">{LEGAL_CONFIG.jurisdiction}</strong>
        .
      </p>
    ),
  },
  {
    id: "terms-updates",
    title: "Updates to These Terms",
    content: (
      <p>
        We may update these Terms &amp; Conditions periodically to reflect
        operational, product, or regulatory changes. The &ldquo;Last
        Updated&rdquo; date at the top of this page indicates the most recent
        revision.
      </p>
    ),
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPageLayout
      currentPath="/terms-and-conditions"
      title="Terms & Conditions"
      summary="The terms governing use of the Parashar Lighting catalog, Inquiry Board quote requests, bespoke fabrication, and intellectual property."
      sections={SECTIONS}
    />
  );
}
