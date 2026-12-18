import React from "react";
import { getAllProducts } from "@/lib/cms";
import { HeroSection } from "@/components/home/HeroSection";
import { ClientLogoCarousel } from "@/components/home/ClientLogoCarousel";
import { ExploreCollections } from "@/components/home/ExploreCollections";
import { FeaturedProjectsTeaser } from "@/components/home/FeaturedProjectsTeaser";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let spotlightProduct = null;
  try {
    const products = await getAllProducts();
    spotlightProduct = products[0] || null;
  } catch {
    spotlightProduct = null;
  }

  return (
    <div>
      {/* 1. Reusable Hero Section (Aceternity Hero Highlight) + Subtle Proof Strip */}
      <HeroSection
        featuredImage={spotlightProduct?.images?.[0]?.src}
        featuredTitle={spotlightProduct?.name}
        featuredSlug={spotlightProduct?.slug}
      />

      {/* 2. Client Logo Carousel (Aceternity Infinite Moving Cards) */}
      <ClientLogoCarousel />

      {/* 3. Explore Collections (driven by src/config/collections.ts -> /products?tag=<tagSlug>) */}
      <ExploreCollections />

      {/* 4. Featured Projects Teaser (opens /projects in a new tab) */}
      <FeaturedProjectsTeaser />

      {/* =====================================================================
          HOMEPAGE EXTENSION SLOT
          Append additional sections (e.g. Lookbook, Materials, Testimonials,
          Custom Trade Banner) directly below this comment.
         ===================================================================== */}
    </div>
  );
}
