"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, ImageIcon } from "lucide-react";
import type { ManufacturingStory } from "@/config/stories";
import { TracingBeam } from "@/components/ui/tracing-beam";
import { Badge } from "@/components/ui/badge";

export interface WpStoryCard {
  id: number;
  slug: string;
  dateLabel: string;
  categoryLabel: string;
  title: string;
  excerpt: string;
  featuredImage: string | null;
  featuredAlt: string;
}

export function StoriesTracingBeam({
  manufacturingStories,
  wpPosts = [],
}: {
  manufacturingStories: ManufacturingStory[];
  wpPosts?: WpStoryCard[];
}) {
  return (
    <div className="space-y-16">
      {/* 6-Chapter Manufacturing & Client Customisation Chronicle inside Aceternity TracingBeam */}
      <TracingBeam className="px-1 sm:px-2">
        <div className="space-y-10 pb-4">
          {manufacturingStories.map((story) => (
            <article
              key={story.id}
              id={story.id}
              className="scroll-mt-24 rounded-2xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md sm:p-8"
            >
              <div className="mb-3 flex flex-wrap items-center gap-2.5">
                <Badge variant="default" className="px-3 py-1 text-xs">
                  Stage {story.step}
                </Badge>
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {story.eyebrow}
                </span>
              </div>

              <h2 className="font-display text-2xl font-bold leading-snug text-foreground sm:text-3xl">
                {story.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {story.summary}
              </p>

              {/* Real workshop photo if configured, else clean editorial Cream/Obsidian photo slot */}
              {story.image ? (
                <div className="mt-6 overflow-hidden rounded-xl border border-border bg-muted">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={story.image}
                      alt={story.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              ) : (
                <div className="mt-6 flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-input bg-muted/50 px-5 py-8 text-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground">
                    <ImageIcon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="font-display text-lg font-semibold text-foreground">
                    {story.eyebrow}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Workshop photo slot &mdash; add in{" "}
                    <code className="rounded bg-background px-1.5 py-0.5 text-[11px] text-foreground">
                      src/config/stories.ts
                    </code>
                  </p>
                </div>
              )}

              {/* Craft & Process Details */}
              <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                {story.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-foreground"
                      aria-hidden="true"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              {/* Customisable Options Strip */}
              {story.customisableOptions.length > 0 && (
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Customisable:
                  </span>
                  {story.customisableOptions.map((opt) => (
                    <Badge
                      key={opt}
                      variant="secondary"
                      className="px-2.5 py-0.5 text-xs font-medium"
                    >
                      {opt}
                    </Badge>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </TracingBeam>

      {/* Optional Live WordPress Stories (rendered below chronicle when published — never hides chronicle) */}
      {wpPosts.length > 0 && (
        <section
          aria-label="Published studio journal stories"
          className="mx-auto max-w-4xl border-t border-border pt-12"
        >
          <div className="mb-8 space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              From the Studio Journal
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
              Recent Dispatches &amp; Notes
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {wpPosts.map((post) => (
              <article
                key={post.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
              >
                {post.featuredImage && (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
                    <img
                      src={post.featuredImage}
                      alt={post.featuredAlt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <Badge variant="secondary">{post.categoryLabel}</Badge>
                      <span className="text-xs text-muted-foreground">
                        {post.dateLabel}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold leading-snug text-foreground">
                      <Link
                        href={`/stories/${post.slug}`}
                        className="hover:underline"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>
                  </div>
                  <Link
                    href={`/stories/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:underline"
                  >
                    Read full story
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
