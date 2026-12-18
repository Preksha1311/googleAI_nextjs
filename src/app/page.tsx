import React from "react";
import { getAllProducts, STORE_API_URL, type StoreProduct } from "@/lib/cms";
import { heroSlides, type HeroSlide } from "@/config/hero";
import { HeroSection } from "@/components/home/HeroSection";
import { ClientLogoCarousel } from "@/components/home/ClientLogoCarousel";
import { ExploreCollections } from "@/components/home/ExploreCollections";
import { FeaturedProjectsTeaser } from "@/components/home/FeaturedProjectsTeaser";

export const dynamic = "force-dynamic";

function productsToHeroSlides(products: StoreProduct[]): HeroSlide[] {
  return products
    .filter((p) => Boolean(p.images?.[0]?.src))
    .slice(0, 5)
    .map((p) => ({
      image: p.images[0].src,
      alt: p.images[0].alt || p.name,
      eyebrow: p.categories?.[0]?.name || "Signature Piece",
      title: p.name,
      href: `/products/${p.slug}`,
      ctaLabel: "View Spec",
    }));
}

async function resolveHeroSlides(): Promise<HeroSlide[]> {
  // 1) Manual editorial override from src/config/hero.ts takes priority
  if (heroSlides.length > 0) {
    return heroSlides;
  }

  // 2) Try WooCommerce featured products first
  try {
    const featuredRes = await fetch(
      `${STORE_API_URL}/products?featured=true&per_page=5`,
      { cache: "no-store" }
    );
    if (featuredRes.ok) {
      const featuredRows = (await featuredRes.json()) as StoreProduct[];
      if (Array.isArray(featuredRows) && featuredRows.length > 0) {
        const mapped = productsToHeroSlides(featuredRows);
        if (mapped.length > 0) return mapped;
      }
    }
  } catch {
    // Fall back to published products below
  }

  // 3) Graceful fallback to published products with valid images
  try {
    const products = await getAllProducts();
    const flagged = products.filter(
      (p) => Boolean((p as StoreProduct & { featured?: boolean }).featured)
    );
    const preferred = flagged.length > 0 ? flagged : products;
    return productsToHeroSlides(preferred);
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const slides = await resolveHeroSlides();

  return (
    <div>
      {/* 1. Reusable Hero Section (FlipWords + Hybrid Featured Carousel) + Proof Strip */}
      <HeroSection slides={slides} />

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
