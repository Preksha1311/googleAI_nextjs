import React from "react";
import type { Metadata } from "next";
import { LEGAL_CONFIG } from "@/config/legal";
import {
  LegalPageLayout,
  type LegalSectionItem,
} from "@/components/legal/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Parashar Lighting handles local browser storage, WhatsApp Business & email inquiries, hosting logs, and data rights under Indian privacy principles.",
};

const SECTIONS: LegalSectionItem[] = [
  {
    id: "scope-information",
    title: "Scope & Information We Collect",
    content: (
      <>
        <p>
          This Privacy Policy explains how {LEGAL_CONFIG.brandName} handles
          information when you browse our website or send us a lighting inquiry.
        </p>
        <p>
          <strong className="text-foreground">Minimal-data architecture:</strong>{" "}
          This website does <strong>not</strong> offer customer accounts, does{" "}
          <strong>not</strong> collect or store passwords, and does{" "}
          <strong>not</strong> process or store payment card or banking details.
        </p>
        <p>
          We receive personal contact details (such as your name, phone number,
          email address, project location, or portfolio/specification files)
          only when you voluntarily share them by messaging us on WhatsApp
          Business or sending us an email.
        </p>
      </>
    ),
  },
  {
    id: "browser-storage",
    title: "Browser Storage (localStorage)",
    content: (
      <>
        <p>
          To make browsing convenient without requiring an account, this site
          uses your browser&apos;s local storage solely for two functional
          purposes:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong className="text-foreground">Inquiry Board items:</strong>{" "}
            Saving the fixtures, variants, and quantities you shortlist while
            browsing so they persist across page reloads on your device.
          </li>
          <li>
            <strong className="text-foreground">Theme preference:</strong>{" "}
            Remembering your chosen Cream (light) or Obsidian (dark) display
            mode.
          </li>
        </ul>
        <p>
          This data stays on your browser and is not transmitted to our servers
          unless you explicitly click to share your Inquiry Board via WhatsApp
          or email. You can clear it anytime via your browser settings or the
          &ldquo;Clear Board&rdquo; button.
        </p>
      </>
    ),
  },
  {
    id: "whatsapp-email-inquiries",
    title: "Inquiries Sent via WhatsApp Business & Email",
    content: (
      <p>
        When you click a WhatsApp Business or email link on our site, your
        message is transmitted through WhatsApp (Meta) or your email provider.
        Those external services operate under their own privacy policies and
        security practices. We use the information you send solely to respond to
        your quotation, specification, or career inquiry and to coordinate
        project fulfillment.
      </p>
    ),
  },
  {
    id: "hosting-logs-content",
    title: "Embedded Content & Server Logs",
    content: (
      <p>
        Like most websites, our hosting infrastructure (Hostinger) may
        automatically record standard technical server logs (such as IP address,
        browser user-agent, requested URL, and timestamp) to maintain security,
        prevent abuse, and diagnose performance issues. We do not sell visitor
        data to third parties.
      </p>
    ),
  },
  {
    id: "retention-rights",
    title: "Data Retention & Your Rights",
    content: (
      <>
        <p>
          We retain inquiry emails and trade correspondence only for as long as
          reasonably necessary to answer your request, support ongoing projects,
          or satisfy applicable accounting and legal obligations.
        </p>
        <p>
          Aligned transparently with India&apos;s Digital Personal Data
          Protection principles, you may write to us at{" "}
          <a
            href={`mailto:${LEGAL_CONFIG.inquiryEmail}`}
            className="font-medium text-foreground underline"
          >
            {LEGAL_CONFIG.inquiryEmail}
          </a>{" "}
          to request access to, correction of, or deletion of personal contact
          details you have shared with us directly.
        </p>
      </>
    ),
  },
  {
    id: "security-practices",
    title: "Security Practices",
    content: (
      <p>
        Our website is served over HTTPS encryption and intentionally minimizes
        data collection by avoiding stored user credentials and on-site payment
        processing. While no internet transmission is 100% immune to risk, we
        apply reasonable administrative and technical safeguards to protect
        correspondence received by our studio.
      </p>
    ),
  },
  {
    id: "childrens-privacy",
    title: "Children's Privacy",
    content: (
      <p>
        This website is intended for architects, interior designers, hospitality
        buyers, and adult homeowners. We do not knowingly collect personal
        information from children under 18 years of age.
      </p>
    ),
  },
  {
    id: "grievance-contact",
    title: "Contact & Grievance Point",
    content: (
      <p>
        For privacy questions, data access/deletion requests, or grievance
        inquiries, please contact {LEGAL_CONFIG.brandName} at{" "}
        <a
          href={`mailto:${LEGAL_CONFIG.inquiryEmail}`}
          className="font-medium text-foreground underline"
        >
          {LEGAL_CONFIG.inquiryEmail}
        </a>{" "}
        or by post at {LEGAL_CONFIG.showroomAddress}.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      currentPath="/privacy-policy"
      title="Privacy Policy"
      summary="A transparent overview of how Parashar Lighting handles local browser storage, WhatsApp & email inquiries, hosting logs, and your privacy rights."
      sections={SECTIONS}
    />
  );
}
