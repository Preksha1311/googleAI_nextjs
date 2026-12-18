import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS, type CollectionConfig } from "@/config/collections";
import { CardSpotlight } from "@/components/aceternity/card-spotlight";

export function ExploreCollections({
  collections = COLLECTIONS,
}: {
  collections?: CollectionConfig[];
}) {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
            Curated by Craft
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            Explore Collections
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--color-muted)]">
            Jump straight into our core lighting and metalwork collections,
            curated for hospitality and residential specifications.
          </p>
        </div>

        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:underline"
        >
          View all products
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {collections.map((collection) => (
          <CardSpotlight key={collection.tagSlug} className="flex h-full flex-col">
            <Link
              href={`/products?tag=${encodeURIComponent(collection.tagSlug)}`}
              className="group flex h-full flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1E1813]">
                <img
                  src={collection.image}
                  alt={collection.seoName}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1E1813]/75 to-transparent" />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-semibold leading-snug text-[var(--color-text)] transition-colors group-hover:text-[var(--color-primary)]">
                    {collection.seoName}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                    {collection.seoDescription}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)]">
                  Explore collection
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </CardSpotlight>
        ))}
      </div>
    </section>
  );
}
