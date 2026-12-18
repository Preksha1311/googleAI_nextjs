"use client";

import React, { useMemo, useState } from "react";
import { Briefcase, Mail, MapPin, MessageCircle } from "lucide-react";
import {
  CAREER_DEPARTMENTS,
  CAREER_ROLES,
  type CareerDepartment,
} from "@/config/careers";
import { LEGAL_CONFIG } from "@/config/legal";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function CareersRoles() {
  const [selectedDepartment, setSelectedDepartment] =
    useState<CareerDepartment>("All");

  const visibleRoles = useMemo(() => {
    if (selectedDepartment === "All") return CAREER_ROLES;
    return CAREER_ROLES.filter(
      (role) => role.department === selectedDepartment
    );
  }, [selectedDepartment]);

  return (
    <div className="space-y-6">
      {/* Department Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter career tracks by department"
        className="flex flex-wrap gap-2"
      >
        {CAREER_DEPARTMENTS.map((dept) => {
          const active = selectedDepartment === dept;
          const count =
            dept === "All"
              ? CAREER_ROLES.length
              : CAREER_ROLES.filter((r) => r.department === dept).length;

          return (
            <button
              key={dept}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedDepartment(dept)}
              className={cn(
                "inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-card text-foreground hover:bg-muted"
              )}
            >
              <span>{dept}</span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-xs",
                  active
                    ? "bg-primary-foreground/15 text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Subtle rolling-applications notice */}
      <p className="text-xs text-muted-foreground">
        All tracks below accept rolling portfolio submissions — apply directly
        via email or WhatsApp Business with no account or form required.
      </p>

      {/* Expandable Role Cards */}
      <Accordion
        type="multiple"
        defaultValue={[CAREER_ROLES[0]?.id || ""]}
        className="space-y-4"
      >
        {visibleRoles.map((role) => {
          const mailSubject = `Application: ${role.title} — ${LEGAL_CONFIG.brandName}`;
          const mailBody = [
            `Namaste ${LEGAL_CONFIG.brandName} Team,`,
            "",
            `I would like to apply for the ${role.title} (${role.department}) track in Jaipur.`,
            "",
            "Name:",
            "Location:",
            "Portfolio / LinkedIn URL:",
            "",
            "(I have attached my resume / work samples to this email.)",
          ].join("\n");

          const mailHref = `mailto:${LEGAL_CONFIG.inquiryEmail}?subject=${encodeURIComponent(
            mailSubject
          )}&body=${encodeURIComponent(mailBody)}`;

          const whatsappHref = buildGeneralWhatsAppUrl(
            `Namaste ${LEGAL_CONFIG.brandName}! I am interested in the ${role.title} (${role.department}) track and would love to share my portfolio link.`
          );

          return (
            <AccordionItem
              key={role.id}
              value={role.id}
              className="overflow-hidden rounded-2xl border border-border bg-card px-5 shadow-sm sm:px-6"
            >
              <AccordionTrigger className="py-5 hover:no-underline">
                <div className="flex flex-1 flex-col gap-2 pr-4 text-left">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">{role.department}</Badge>
                    <Badge variant="outline">{role.statusLabel}</Badge>
                  </div>
                  <h3 className="font-display text-2xl font-bold leading-snug text-foreground sm:text-3xl">
                    {role.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {role.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="h-3.5 w-3.5" />
                      {role.employmentType}
                    </span>
                  </div>
                </div>
              </AccordionTrigger>

              <AccordionContent className="border-t border-border pb-6 pt-5">
                <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {role.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="space-y-2.5 rounded-xl border border-border bg-background p-4">
                    <h4 className="text-xs font-semibold uppercase tracking-widest text-foreground">
                      What You&apos;ll Build
                    </h4>
                    <ul className="list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted-foreground">
                      {role.whatYouWillBuild.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5 rounded-xl border border-border bg-background p-4">
                    <h4 className="text-xs font-semibold uppercase tracking-widest text-foreground">
                      What to Share
                    </h4>
                    <ul className="list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted-foreground">
                      {role.whatToShare.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Zero-backend application actions */}
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild variant="default" size="default">
                    <a href={mailHref}>
                      <Mail className="h-4 w-4" />
                      Apply via Email
                    </a>
                  </Button>
                  <Button asChild variant="whatsapp" size="default">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Quick Message on WhatsApp
                    </a>
                  </Button>
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}
