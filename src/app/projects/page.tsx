import React from "react";
import type { Metadata } from "next";
import { getPostsByCategorySlug } from "@/lib/cms";
import {
  MasonryBentoGrid,
  type MasonryBentoItem,
} from "@/components/ui/masonry-bento-grid";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Installed architectural and hospitality lighting projects by Parashar Lighting.",
};

/**
 * Curated studio showcase fallbacks (used ONLY when 0 WordPress posts exist
 * in the "projects" category). Pure visual gallery — no Inquiry Board actions.
 */
const SAMPLE_PROJECT_ITEMS: MasonryBentoItem[] = [
  {
    id: 9001,
    title: "Jaipur Courtyard Residence",
    eyebrow: "Residential • Jaipur",
    description:
      "Bespoke verdigris and hand-patinated wall sconces illuminating carved sandstone verandas.",
    image:
      "https://marvelous-darkorchid-hippopotamus-97.hostingersite.com/cms/wp-content/uploads/2026/12/PHOTO-2026-10-22-07-21-14.jpg",
    alt: "Handcrafted green wall lamp installed in courtyard residence",
  },
  {
    id: 9002,
    title: "Udaipur Heritage Reading Lounge",
    eyebrow: "Hospitality • Udaipur",
    description:
      "Sculptural bedside and console table lamps designed for warm ambient evening light.",
    image:
      "https://marvelous-darkorchid-hippopotamus-97.hostingersite.com/cms/wp-content/uploads/2026/12/PHOTO-2026-10-06-18-26-36.jpg",
    alt: "Handcrafted sculptural table lamp in heritage reading lounge",
  },
  {
    id: 9003,
    title: "Aravalli Villa Entry Foyer",
    eyebrow: "Residential • Udaipur",
    description:
      "Layered artisan wall fixtures paired with warm architectural grazing along plaster arches.",
    image:
      "https://marvelous-darkorchid-hippopotamus-97.hostingersite.com/cms/wp-content/uploads/2026/12/PHOTO-2026-10-22-07-21-14.jpg",
    alt: "Artisan wall light accenting foyer plaster wall",
  },
];

export default async function ProjectsPage() {
  const posts = await getPostsByCategorySlug("projects", 24);
  const usingFallback = posts.length === 0;

  const items: MasonryBentoItem[] = usingFallback
    ? SAMPLE_PROJECT_ITEMS
    : posts.map((post) => ({
        id: post.id,
        title: post.title,
        eyebrow: post.categories.join(" • ") || "Featured Project",
        description: post.excerpt,
        image: post.featuredImage || "/logo-mark.svg",
        alt: post.featuredAlt || post.title,
      }));

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
      <div className="mb-10 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Installed Showcase
        </p>
        <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
          Projects
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground">
          A visual showcase of our hospitality, palace, and residential lighting
          installations across India.
        </p>
      </div>

      {usingFallback && (
        <div className="mb-6 rounded-xl border border-border bg-muted px-4 py-3 text-sm text-muted-foreground">
          Showing curated studio project previews — publish WordPress posts in
          the <strong className="text-foreground">projects</strong> category to
          populate this gallery automatically.
        </div>
      )}

      <MasonryBentoGrid items={items} />
    </div>
  );
}
