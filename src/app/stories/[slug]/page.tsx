import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { getPostBySlug } from "@/lib/cms";
import { sanitizeCmsHtml } from "@/lib/sanitize";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Story Not Found" };
  return {
    title: post.title,
    description: post.excerpt.slice(0, 155),
  };
}

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/stories"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Stories
      </Link>

      <header className="mt-6 space-y-4">
        <p className="text-sm font-medium text-muted-foreground">
          {new Date(post.date).toLocaleDateString("en-IN", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
        <h1 className="font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl">
          {post.title}
        </h1>
      </header>

      {post.featuredImage && (
        <div className="mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-muted">
          <img
            src={post.featuredImage}
            alt={post.featuredAlt}
            className="h-full w-full object-cover"
          />
        </div>
      )}

      <div
        className="mt-8 space-y-4 text-base leading-relaxed text-foreground [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:font-semibold [&_p]:mb-4"
        dangerouslySetInnerHTML={{ __html: sanitizeCmsHtml(post.contentHtml) }}
      />
    </article>
  );
}
