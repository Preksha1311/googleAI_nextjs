import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { getPostsByCategorySlug } from "@/lib/cms";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import {
  CUSTOMISABLE_HIGHLIGHTS,
  MANUFACTURING_STORIES,
} from "@/config/stories";
import {
  StoriesTracingBeam,
  type WpStoryCard,
} from "@/components/stories/StoriesTracingBeam";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Stories — Manufacturing & Customisation",
  description:
    "Inside Parashar Lighting's Jaipur workshop: how we manufacture and customise chandeliers, metal finishes, glass tints, cloth shades, décor, and wooden furniture to client briefs.",
};

export default async function StoriesPage() {
  const posts = await getPostsByCategorySlug("stories", 24);

  const wpPosts: WpStoryCard[] = posts.map((post) => ({
    id: post.id,
    slug: post.slug,
    dateLabel: new Date(post.date).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }),
    categoryLabel: post.categories[0] || "Stories",
    title: post.title,
    excerpt: post.excerpt,
    featuredImage: post.featuredImage,
    featuredAlt: post.featuredAlt || post.title,
  }));

  const whatsappHref = buildGeneralWhatsAppUrl(
    "Namaste Parashar Lighting! I have a custom fixture or project brief I would like to discuss."
  );

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16">
      {/* Editorial Header */}
      <header className="mx-auto mb-10 max-w-4xl space-y-4">
        <Badge variant="secondary" className="gap-1.5 px-3.5 py-1 text-xs">
          <Sparkles className="h-3.5 w-3.5" />
          Jaipur Workshop Chronicle
        </Badge>
        <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          How We Manufacture &amp; Customise Every Piece
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Every chandelier, wall sconce, table lamp, cloth shade, décor accent,
          and custom wooden furniture piece is shaped in-house in Jaipur around
          your room proportions, finish palette, and architectural brief.
        </p>

        {/* "What Clients Can Customise" Chip Strip */}
        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            What Clients Can Customise
          </p>
          <div className="flex flex-wrap gap-2">
            {CUSTOMISABLE_HIGHLIGHTS.map((item) => (
              <span
                key={item}
                className="inline-flex items-center rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* 6-Chapter Chronicle inside Aceternity TracingBeam (+ live WP posts if published) */}
      <StoriesTracingBeam
        manufacturingStories={MANUFACTURING_STORIES}
        wpPosts={wpPosts}
      />

      {/* Closing CTA Band (zero Add to Board buttons) */}
      <section className="mx-auto mt-16 max-w-4xl rounded-3xl border border-border bg-muted p-8 sm:p-10">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Bespoke &amp; Hospitality Inquiries
          </p>
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Have a Custom Fixture or Project Brief?
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Share your ceiling height, room photos, finish references, or
            hospitality BOQ with our Jaipur studio for tailored sizing and
            quotations.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild variant="default" size="lg">
              <Link href="/contact-us?type=custom">
                Request Customisation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/products">Browse Catalog</Link>
            </Button>
            <Button asChild variant="whatsapp" size="lg">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp Business
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
