import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS, type CollectionConfig } from "@/config/collections";
import {
  MasonryBentoGrid,
  type MasonryBentoItem,
} from "@/components/ui/masonry-bento-grid";

export function ExploreCollections({
  collections = COLLECTIONS,
}: {
  collections?: CollectionConfig[];
}) {
  const items: MasonryBentoItem[] = collections.map((collection, index) => ({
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
    <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Curated by Craft
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-foreground sm:text-4xl">
            Explore Collections
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Jump straight into our core lighting and metalwork collections,
            curated for hospitality and residential specifications.
          </p>
        </div>

        <Link
          href="/collections"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:underline"
        >
          View All Collections
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <MasonryBentoGrid items={items} />
    </section>
  );
}
