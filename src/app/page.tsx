import React from "react";
import {
  getAllProducts,
  getPostsByCategorySlug,
  STORE_API_URL,
  type StoreProduct,
} from "@/lib/cms";
import {
  HERO_ATMOSPHERES,
  type ResolvedHeroAtmosphere,
} from "@/config/hero";
import { HeroSection } from "@/components/home/HeroSection";
import { ClientLogoCarousel } from "@/components/home/ClientLogoCarousel";
import { ExploreCollections } from "@/components/home/ExploreCollections";
import { FeaturedProjectsTeaser } from "@/components/home/FeaturedProjectsTeaser";

export const dynamic = "force-dynamic";

interface CandidateVisual {
  image: string;
  alt: string;
  title: string;
  href: string;
  searchTokens: string;
  sourceLabel: string;
}

function isRealImageUrl(src?: string | null): src is string {
  if (!src) return false;
  return !src.toLowerCase().includes("woocommerce-placeholder");
}

function productToCandidate(product: StoreProduct): CandidateVisual | null {
  const realImg = (product.images || []).find((img) => isRealImageUrl(img.src));
  if (!realImg) return null;

  const tokens = [
    product.name,
    product.slug,
    ...(product.categories || []).flatMap((c) => [c.name, c.slug]),
    ...(product.tags || []).flatMap((t) => [t.name, t.slug]),
  ]
    .join(" ")
    .toLowerCase();

  return {
    image: realImg.src,
    alt: realImg.alt || product.name,
    title: product.name,
    href: `/products/${product.slug}`,
    searchTokens: tokens,
    sourceLabel: `WooCommerce product: ${product.name}`,
  };
}

async function resolveHeroAtmospheres(): Promise<ResolvedHeroAtmosphere[]> {
  const candidates: CandidateVisual[] = [];
  const seenImages = new Set<string>();

  const addCandidate = (c: CandidateVisual | null) => {
    if (!c || seenImages.has(c.image)) return;
    seenImages.add(c.image);
    candidates.push(c);
  };

  // 1) Featured WooCommerce products first
  try {
    const featuredRes = await fetch(
      `${STORE_API_URL}/products?featured=true&per_page=12`,
      { cache: "no-store" }
    );
    if (featuredRes.ok) {
      const rows = (await featuredRes.json()) as StoreProduct[];
      if (Array.isArray(rows)) {
        rows.forEach((p) => addCandidate(productToCandidate(p)));
      }
    }
  } catch {
    // Continue to published products
  }

  // 2) Published WooCommerce products + WordPress projects posts
  try {
    const [products, projectPosts] = await Promise.all([
      getAllProducts(),
      getPostsByCategorySlug("projects", 12),
    ]);

    products.forEach((p) => addCandidate(productToCandidate(p)));

    for (const post of projectPosts) {
      if (isRealImageUrl(post.featuredImage)) {
        addCandidate({
          image: post.featuredImage,
          alt: post.featuredAlt || post.title,
          title: post.title,
          href: "/projects",
          searchTokens: `${post.title} ${post.categories.join(" ")}`.toLowerCase(),
          sourceLabel: `WP project: ${post.title}`,
        });
      }
    }
  } catch {
    // Keep whatever candidates were collected
  }

  const usedImages = new Set<string>();

  return HERO_ATMOSPHERES.map((cfg, index) => {
    // Manual editorial override in src/config/hero.ts takes priority
    if (cfg.image) {
      usedImages.add(cfg.image);
      return {
        id: cfg.id,
        number: cfg.number,
        label: cfg.label,
        headlineWord: cfg.headlineWord,
        kelvin: cfg.kelvin,
        glowDark: cfg.glowDark,
        glowLight: cfg.glowLight,
        swatches: cfg.swatches,
        image: cfg.image,
        imageAlt: cfg.imageAlt || cfg.title || cfg.fallbackTitle,
        title: cfg.title || cfg.fallbackTitle,
        href: cfg.href || cfg.defaultHref,
        matchedSource: "Manual override (src/config/hero.ts)",
      };
    }

    // Prefer an unused candidate matching this atmosphere's keywords
    let matched = candidates.find(
      (c) =>
        !usedImages.has(c.image) &&
        cfg.matchKeywords.some((kw) => c.searchTokens.includes(kw))
    );

    // Next, prefer any unused real candidate so all 4 tabs stay distinct when enough exist
    if (!matched) {
      matched = candidates.find((c) => !usedImages.has(c.image));
    }

    // Final graceful fallback if fewer than 4 distinct real images exist in WooCommerce yet
    if (!matched && candidates.length > 0) {
      matched = candidates[index % candidates.length];
    }

    if (matched) {
      usedImages.add(matched.image);
    }

    const isBespoke = cfg.id === "bespoke";
    const resolvedHref = isBespoke
      ? cfg.defaultHref
      : cfg.href || cfg.defaultHref || matched?.href || "/products";

    return {
      id: cfg.id,
      number: cfg.number,
      label: cfg.label,
      headlineWord: cfg.headlineWord,
      kelvin: cfg.kelvin,
      glowDark: cfg.glowDark,
      glowLight: cfg.glowLight,
      swatches: cfg.swatches,
      image: matched?.image || "/logo-mark.svg",
      imageAlt: matched?.alt || cfg.fallbackTitle,
      title: isBespoke
        ? cfg.fallbackTitle
        : matched?.title || cfg.fallbackTitle,
      href: resolvedHref,
      matchedSource: matched?.sourceLabel || "Fallback",
    };
  });
}

export default async function HomePage() {
  const atmospheres = await resolveHeroAtmospheres();

  return (
    <div>
      {/* 1. Four-Atmosphere Jaipur Arch Hero Showcase */}
      <HeroSection atmospheres={atmospheres} />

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
