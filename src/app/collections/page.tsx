import React from "react";
import type { Metadata } from "next";
import { COLLECTIONS } from "@/config/collections";
import {
  MasonryBentoGrid,
  type MasonryBentoItem,
} from "@/components/ui/masonry-bento-grid";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore Parashar Lighting curated collections — handcrafted chandeliers, table lamps, outdoor lighting, and bespoke metalwork.",
};

export default function CollectionsPage() {
  const items: MasonryBentoItem[] = COLLECTIONS.map((collection, index) => ({
    id: collection.tagSlug,
    eyebrow: index === 0 ? "Signature Collection" : "Curated Collection",
    title: collection.seoName,
    description: collection.seoDescription,
    image: collection.image,
    alt: collection.seoName,
    href: `/products?tag=${encodeURIComponent(collection.tagSlug)}`,
    ctaLabel: "Explore collection",
  }));

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
      <div className="mb-10 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Curated by Craft
        </p>
        <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
          Collections
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground">
          Browse our signature lighting and metalwork collections. Select any
          collection to view matching pieces and refine by Category, Material,
          and Finish.
        </p>
      </div>

      <MasonryBentoGrid items={items} />
    </div>
  );
}
