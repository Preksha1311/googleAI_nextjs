import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  MasonryBentoGrid,
  type MasonryBentoItem,
} from "@/components/ui/masonry-bento-grid";

export interface ProjectTeaserItem {
  id: string;
  title: string;
  location: string;
  description: string;
  image: string;
}

const DEFAULT_TEASERS: ProjectTeaserItem[] = [
  {
    id: "teaser-1",
    title: "Courtyard Residence — Jaipur",
    location: "Residential Lighting",
    description:
      "Hand-patinated wall lamps framing sandstone corridors and evening courtyards.",
    image:
      "https://marvelous-darkorchid-hippopotamus-97.hostingersite.com/cms/wp-content/uploads/2026/12/PHOTO-2026-10-22-07-21-14.jpg",
  },
  {
    id: "teaser-2",
    title: "Boutique Reading Lounge — Udaipur",
    location: "Hospitality",
    description:
      "Sculptural table lamps crafted for warm bedside and lounge illumination.",
    image:
      "https://marvelous-darkorchid-hippopotamus-97.hostingersite.com/cms/wp-content/uploads/2026/12/PHOTO-2026-10-06-18-26-36.jpg",
  },
  {
    id: "teaser-3",
    title: "Aravalli Villa Entry Foyer — Udaipur",
    location: "Architectural Grazing",
    description:
      "Layered artisan wall fixtures paired with warm evening glow along hand-finished plaster arches.",
    image:
      "https://marvelous-darkorchid-hippopotamus-97.hostingersite.com/cms/wp-content/uploads/2026/12/PHOTO-2026-10-22-07-21-14.jpg",
  },
];

export function FeaturedProjectsTeaser({
  items = DEFAULT_TEASERS,
}: {
  items?: ProjectTeaserItem[];
}) {
  const bentoItems: MasonryBentoItem[] = items.map((project) => ({
    id: project.id,
    eyebrow: project.location,
    title: project.title,
    description: project.description,
    image: project.image,
    alt: project.title,
    href: "/projects",
    externalTab: true,
    ctaLabel: "Open in Projects Gallery",
  }));

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Installed Works
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-foreground sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Explore how our handcrafted chandeliers, sconces, and lamps live
            inside hospitality and residential interiors.
          </p>
        </div>

        <Button asChild size="default">
          <a href="/projects" target="_blank" rel="noopener noreferrer">
            Open Projects Gallery
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Button>
      </div>

      <MasonryBentoGrid items={bentoItems} />
    </section>
  );
}
