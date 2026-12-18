import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getPosts } from "@/lib/cms";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Stories, studio notes, and styling guides from Parashar Handicrafts.",
};

export default async function BlogIndexPage() {
  const posts = await getPosts(12);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
      <div className="mb-10 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
          Studio Notes
        </p>
        <h1 className="font-display text-4xl font-bold sm:text-5xl">
          Craft Journal
        </h1>
        <p className="max-w-2xl text-base text-[var(--color-muted)]">
          Inspiration, materials, and lighting care from Parashar Handicrafts.
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-12 text-center">
          <p className="font-display text-2xl font-semibold">No articles yet</p>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Publish posts in WordPress to display them here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <Card key={post.id} className="flex flex-col overflow-hidden">
              {post.featuredImage && (
                <Link
                  href={`/blog/${post.slug}`}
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
                    href={`/blog/${post.slug}`}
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
                  href={`/blog/${post.slug}`}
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
