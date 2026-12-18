import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen } from "lucide-react";
import { getPostsByCategorySlug } from "@/lib/cms";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Stories",
  description:
    "Behind-the-craft stories, material journals, and lighting inspiration from Parashar Handicrafts.",
};

export default async function StoriesPage() {
  const posts = await getPostsByCategorySlug("stories", 24);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
      <div className="mb-10 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
          Studio Journal
        </p>
        <h1 className="font-display text-4xl font-bold text-[var(--color-text)] sm:text-5xl">
          Stories
        </h1>
        <p className="max-w-2xl text-base text-[var(--color-muted)]">
          Essays on metalwork, artisan workshops, finishes, and lighting design.
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-12 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-surface)] text-[var(--color-primary)]">
            <BookOpen className="h-7 w-7" />
          </div>
          <h2 className="font-display text-3xl font-semibold text-[var(--color-text)]">
            Stories coming soon
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--color-muted)]">
            Publish WordPress posts under the{" "}
            <strong className="text-[var(--color-text)]">stories</strong>{" "}
            category in <code className="rounded bg-[var(--color-surface)] px-1.5 py-0.5">/cms/wp-admin</code>{" "}
            and they will appear here automatically.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link href="/products">Explore Products</Link>
            </Button>
            <Button asChild variant="outline">
              <a href="/projects" target="_blank" rel="noopener noreferrer">
                View Projects Gallery
              </a>
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <Card key={post.id} className="flex flex-col overflow-hidden">
              {post.featuredImage && (
                <Link
                  href={`/stories/${post.slug}`}
                  className="block aspect-[16/10] overflow-hidden bg-[var(--color-surface)]"
                >
                  <img
                    src={post.featuredImage}
                    alt={post.featuredAlt}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </Link>
              )}
              <CardHeader>
                <p className="text-xs font-medium text-[var(--color-muted)]">
                  {new Date(post.date).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
                <CardTitle className="text-2xl">
                  <Link
                    href={`/stories/${post.slug}`}
                    className="hover:text-[var(--color-primary)]"
                  >
                    {post.title}
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="line-clamp-3 text-sm leading-relaxed text-[var(--color-muted)]">
                  {post.excerpt}
                </p>
              </CardContent>
              <CardFooter>
                <Link
                  href={`/stories/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:underline"
                >
                  Read story
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
