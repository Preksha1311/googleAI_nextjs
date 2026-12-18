/**
 * Single source of truth for Parashar Lighting Collections.
 *
 * Each collection decouples its editable SEO-facing copy (seoName, seoDescription,
 * metaTitle, metaDescription) from its WooCommerce Product Tag (`tagSlug`).
 * You can refine any SEO title or description here without renaming or breaking
 * the underlying WooCommerce Product Tag.
 */
export interface CollectionConfig {
  seoName: string;
  seoDescription: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  tagSlug: string;
}

export const COLLECTIONS: CollectionConfig[] = [
  {
    seoName: "Chandeliers & Hangings",
    seoDescription:
      "Statement brass, crystal, and hand-blown glass chandeliers and architectural hangings tailored for grand hotel lobbies, double-height foyers, and dining rooms.",
    metaTitle: "Chandeliers & Hangings — Bespoke Architectural Lighting",
    metaDescription:
      "Explore handcrafted chandeliers, pendant lights, and statement hanging fixtures by Parashar Lighting for luxury hospitality and residential interiors.",
    image:
      "https://marvelous-darkorchid-hippopotamus-97.hostingersite.com/cms/wp-content/uploads/2026/12/PHOTO-2026-10-22-07-21-14.jpg",
    // Live WooCommerce tag slug (verified in /wc/store/v1/products/tags)
    tagSlug: "chandelier",
  },
  {
    seoName: "Lamps & Table Lamps",
    seoDescription:
      "Sculptural table lamps, bedside accent lamps, and warm ambient wall sconces finished by Jaipur artisans for intimate lounges, suites, and living spaces.",
    metaTitle: "Lamps & Table Lamps — Handcrafted Accent Lighting",
    metaDescription:
      "Discover artisanal table lamps, bedside lighting, and wall lamps crafted by Parashar Lighting in brass, glass, and hand-patinated finishes.",
    image:
      "https://marvelous-darkorchid-hippopotamus-97.hostingersite.com/cms/wp-content/uploads/2026/12/PHOTO-2026-10-06-18-26-36.jpg",
    // Live WooCommerce tag slug (verified; 'table' and 'wall-lamp' also exist)
    tagSlug: "lamp",
  },
  {
    seoName: "Outdoor & Custom Furniture",
    seoDescription:
      "Weather-resistant architectural lanterns, courtyard gate lights, bollards, and bespoke metalwork furniture engineered for resorts, terraces, and heritage facades.",
    metaTitle: "Outdoor Lighting & Custom Furniture — Hospitality & Grounds",
    metaDescription:
      "Browse custom exterior lighting, courtyard lanterns, and bespoke metal furniture designed by Parashar Lighting for hotels, palaces, and residences.",
    image:
      "https://marvelous-darkorchid-hippopotamus-97.hostingersite.com/cms/wp-content/uploads/2026/12/PHOTO-2026-10-22-07-21-14.jpg",
    // PLACEHOLDER tagSlug — create this tag in WooCommerce or swap to your preferred tag slug
    tagSlug: "outdoor-custom-furniture",
  },

  /*
   * === HOW TO ADD MORE COLLECTIONS LATER ===
   * Duplicate the block below, fill in your SEO copy and image, and set `tagSlug`
   * to the exact WooCommerce Product Tag slug:
   *
   * {
   *   seoName: "Wall Sconces & Picture Lights",
   *   seoDescription:
   *     "Directional gallery lights and sculpted brass wall sconces for corridors and artwork.",
   *   metaTitle: "Wall Sconces & Picture Lights — Parashar Lighting",
   *   metaDescription:
   *     "Explore handcrafted wall sconces and picture lights from Parashar Lighting.",
   *   image: "https://marvelous-darkorchid-hippopotamus-97.hostingersite.com/cms/wp-content/uploads/...",
   *   tagSlug: "wall-lamp",
   * },
   */
];

export function getCollectionByTagSlug(
  slug: string | null | undefined
): CollectionConfig | undefined {
  if (!slug) return undefined;
  const normalized = slug.trim().toLowerCase();
  return COLLECTIONS.find((c) => c.tagSlug.toLowerCase() === normalized);
}
