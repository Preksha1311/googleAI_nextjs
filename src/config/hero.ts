import { COLLECTIONS } from "@/config/collections";

/**
 * Parashar Lighting — Four-Atmosphere Jaipur Arch Hero Configuration
 *
 * Each atmosphere automatically pairs with a real WooCommerce product (or
 * WordPress project) photograph. To override any atmosphere with your own
 * curated editorial photo, drop the image into `public/images/hero/`
 * (e.g., `public/images/hero/royal.webp`) and set `image`, `title`, or `href`
 * on that entry below.
 */

export interface MaterialSwatch {
  name: string;
  gradient: string;
}

export interface HeroAtmosphereConfig {
  id: "royal" | "modern" | "minimal" | "bespoke";
  number: string;
  label: string;
  headlineWord: string;
  kelvin: string;
  /** Subtle ambient radial wash behind the arch in Dark Mode (~7–8% opacity) */
  glowDark: string;
  /** Subtle ambient radial wash behind the arch in Light Mode (~5–6% opacity) */
  glowLight: string;
  swatches: [MaterialSwatch, MaterialSwatch, MaterialSwatch];
  defaultHref: string;
  fallbackTitle: string;
  /** Keywords used to match the best real WooCommerce product automatically */
  matchKeywords: string[];
  /** Optional manual editorial overrides (leave undefined for automatic WooCommerce matching) */
  image?: string;
  imageAlt?: string;
  title?: string;
  href?: string;
}

export interface ResolvedHeroAtmosphere {
  id: HeroAtmosphereConfig["id"];
  number: string;
  label: string;
  headlineWord: string;
  kelvin: string;
  glowDark: string;
  glowLight: string;
  swatches: [MaterialSwatch, MaterialSwatch, MaterialSwatch];
  image: string;
  imageAlt: string;
  title: string;
  href: string;
  matchedSource: string;
}

// Resolve real collection tag slugs directly from src/config/collections.ts
const CHANDELIER_TAG = COLLECTIONS[0]?.tagSlug;
const LAMP_TAG = COLLECTIONS[1]?.tagSlug;

export const HERO_ATMOSPHERES: HeroAtmosphereConfig[] = [
  {
    id: "royal",
    number: "01",
    label: "ROYAL",
    headlineWord: "heritage.",
    kelvin: "~2200K",
    glowDark: "rgba(217, 160, 82, 0.085)",
    glowLight: "rgba(186, 134, 62, 0.06)",
    swatches: [
      {
        name: "Antique Brass",
        gradient: "radial-gradient(circle at 30% 30%, #B89B5E, #6E582C 70%, #3E3118)",
      },
      {
        name: "Cut Crystal",
        gradient: "radial-gradient(circle at 30% 30%, #FFFFFF, #D7DDE5 55%, #9AA3B0)",
      },
      {
        name: "Warm Amber",
        gradient: "radial-gradient(circle at 30% 30%, #E0B268, #9C6D2B 70%, #5C3E14)",
      },
    ],
    defaultHref: CHANDELIER_TAG
      ? `/products?tag=${encodeURIComponent(CHANDELIER_TAG)}`
      : "/products",
    fallbackTitle: "Royal Crystal & Brass Chandelier",
    matchKeywords: ["chandelier", "royal", "crystal", "palace", "french", "british"],
    // Optional editorial override:
    // image: "/images/hero/royal.webp",
  },
  {
    id: "modern",
    number: "02",
    label: "MODERN",
    headlineWord: "ambience.",
    kelvin: "~3000K",
    glowDark: "rgba(214, 200, 176, 0.075)",
    glowLight: "rgba(148, 138, 122, 0.055)",
    swatches: [
      {
        name: "Brushed Graphite",
        gradient: "radial-gradient(circle at 30% 30%, #737A86, #3B4049 65%, #1E2126)",
      },
      {
        name: "Opal Glass",
        gradient: "radial-gradient(circle at 30% 30%, #FFFFFF, #E5E8EC 65%, #B9C0CA)",
      },
      {
        name: "Matte Brass",
        gradient: "radial-gradient(circle at 30% 30%, #C6B180, #8A774A 70%, #52462A)",
      },
    ],
    defaultHref: LAMP_TAG
      ? `/products?tag=${encodeURIComponent(LAMP_TAG)}`
      : "/products",
    fallbackTitle: "Architectural Wall & Ambient Lighting",
    matchKeywords: ["modern", "wall-lamp", "wall_light", "wall", "sconce", "green"],
    // Optional editorial override:
    // image: "/images/hero/modern.webp",
  },
  {
    id: "minimal",
    number: "03",
    label: "MINIMAL",
    headlineWord: "elegance.",
    kelvin: "~3500K",
    glowDark: "rgba(218, 224, 234, 0.075)",
    glowLight: "rgba(130, 140, 156, 0.055)",
    swatches: [
      {
        name: "Alabaster",
        gradient: "radial-gradient(circle at 30% 30%, #F8F9FA, #DDE0E5 65%, #B5BBC4)",
      },
      {
        name: "Matte Black",
        gradient: "radial-gradient(circle at 30% 30%, #4A4E57, #22252B 65%, #0F1012)",
      },
      {
        name: "Raw Silver",
        gradient: "radial-gradient(circle at 30% 30%, #EEF0F3, #B7BEC8 65%, #7B8390)",
      },
    ],
    defaultHref: "/products",
    fallbackTitle: "Sculptural Table & Accent Lamp",
    matchKeywords: ["minimal", "table_lamp", "table", "lamp", "white", "clear"],
    // Optional editorial override:
    // image: "/images/hero/minimal.webp",
  },
  {
    id: "bespoke",
    number: "04",
    label: "BESPOKE",
    headlineWord: "warmth.",
    kelvin: "~2700K",
    glowDark: "rgba(222, 174, 108, 0.08)",
    glowLight: "rgba(182, 142, 86, 0.06)",
    swatches: [
      {
        name: "Coloured Glass",
        gradient: "radial-gradient(circle at 30% 30%, #7BA68A, #3C634B 68%, #20382A)",
      },
      {
        name: "Woven Shade",
        gradient: "radial-gradient(circle at 30% 30%, #E0D8CC, #ABA090 70%, #6F665B)",
      },
      {
        name: "Carved Wood",
        gradient: "radial-gradient(circle at 30% 30%, #9E7C5C, #5F4630 70%, #342519)",
      },
    ],
    defaultHref: "/contact-us?type=custom",
    fallbackTitle: "Bespoke Jaipur Commission",
    matchKeywords: ["bespoke", "custom", "natural", "peacock", "bird", "animal", "outdoor"],
    // Optional editorial override:
    // image: "/images/hero/bespoke.webp",
  },
];
