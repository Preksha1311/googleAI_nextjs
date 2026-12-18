import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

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
];

export function FeaturedProjectsTeaser({
  items = DEFAULT_TEASERS,
}: {
  items?: ProjectTeaserItem[];
}) {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
            Installed Works
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--color-muted)]">
            Explore how our handcrafted fixtures live inside residential and
            hospitality interiors, and add project references directly to your
            Inquiry Board.
          </p>
        </div>

        <Button asChild size="default">
          <a href="/projects" target="_blank" rel="noopener noreferrer">
            Open Projects Gallery
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {items.map((project) => (
          <a
            key={project.id}
            href="/projects"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1E1813]">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1E1813]/90 via-[#1E1813]/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-[#FAF6F0]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E8B968]">
                    {project.location}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                    {project.title}
                  </h3>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF6F0] text-[#1E1813] transition-transform duration-200 group-hover:scale-105">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </div>
            <div className="p-6">
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                {project.description}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
