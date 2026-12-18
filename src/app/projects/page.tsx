import React from "react";
import type { Metadata } from "next";
import { getPostsByCategorySlug } from "@/lib/cms";
import { ProjectsGalleryClient } from "@/components/ProjectsGalleryClient";
import type { FocusProjectCard } from "@/components/aceternity/focus-cards";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Installed architectural and hospitality lighting projects by Parashar Handicrafts.",
};

const SAMPLE_PROJECT_CARDS: FocusProjectCard[] = [
  {
    id: 9001,
    slug: "jaipur-courtyard-residence",
    title: "Jaipur Courtyard Residence",
    location: "Residential • Jaipur",
    excerpt:
      "Bespoke verdigris and aged brass wall sconces illuminating hand-carved sandstone verandas.",
    src: "https://marvelous-darkorchid-hippopotamus-97.hostingersite.com/cms/wp-content/uploads/2026/12/PHOTO-2026-10-22-07-21-14.jpg",
    alt: "Handcrafted green wall lamp installed in courtyard residence",
    isSample: true,
  },
  {
    id: 9002,
    slug: "udaipur-heritage-lounge",
    title: "Udaipur Heritage Reading Lounge",
    location: "Hospitality • Udaipur",
    excerpt:
      "Sculptural bedside and console table lamps designed for warm ambient evening light.",
    src: "https://marvelous-darkorchid-hippopotamus-97.hostingersite.com/cms/wp-content/uploads/2026/12/PHOTO-2026-10-06-18-26-36.jpg",
    alt: "Handcrafted sculptural table lamp in heritage reading lounge",
    isSample: true,
  },
  {
    id: 9003,
    slug: "aravalli-villa-foyer",
    title: "Aravalli Villa Entry Foyer",
    location: "Residential • Udaipur",
    excerpt:
      "Layered artisan wall fixtures paired with warm architectural grazing along plaster arches.",
    src: "https://marvelous-darkorchid-hippopotamus-97.hostingersite.com/cms/wp-content/uploads/2026/12/PHOTO-2026-10-22-07-21-14.jpg",
    alt: "Artisan wall light accenting foyer plaster wall",
    isSample: true,
  },
];

export default async function ProjectsPage() {
  const posts = await getPostsByCategorySlug("projects", 24);
  const usingFallback = posts.length === 0;

  const cards: FocusProjectCard[] = usingFallback
    ? SAMPLE_PROJECT_CARDS
    : posts.map((post) => ({
        id: post.id,
        slug: post.slug,
        title: post.title,
        location: post.categories.join(" • ") || "Featured Project",
        excerpt: post.excerpt,
        src: post.featuredImage || "/logo-mark.svg",
        alt: post.featuredAlt || post.title,
      }));

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
      <div className="mb-10 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
          Installed Gallery
        </p>
        <h1 className="font-display text-4xl font-bold text-[var(--color-text)] sm:text-5xl">
          Projects
        </h1>
        <p className="max-w-2xl text-base text-[var(--color-muted)]">
          Browse our architectural and interior lighting installations. Use{" "}
          <strong className="text-[var(--color-text)]">
            Direct Add to Board
          </strong>{" "}
          on any project to save it as a reference for your inquiry.
        </p>
      </div>

      <ProjectsGalleryClient cards={cards} usingFallback={usingFallback} />
    </div>
  );
}
