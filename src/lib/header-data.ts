import { decodeHTML } from "entities";
import { STORE_API_URL, WC_V3_API_URL, type StoreProduct } from "@/lib/cms";

export interface HeaderCategoryChild {
  name: string;
  slug: string;
  count: number;
}

export interface HeaderCategoryItem {
  name: string;
  slug: string;
  count: number;
  children: HeaderCategoryChild[];
}

export interface HeaderFeaturedProduct {
  title: string;
  slug: string;
  eyebrow: string;
  image: string;
  imageAlt: string;
}

export interface HeaderMenuData {
  categories: HeaderCategoryItem[];
  featuredProduct: HeaderFeaturedProduct | null;
  bespokeFeaturedImage: string | null;
}

interface RawCategory {
  id: number;
  name: string;
  slug: string;
  parent: number;
  count?: number;
}

function isRealImageUrl(src?: string | null): src is string {
  if (!src) return false;
  return !src.toLowerCase().includes("woocommerce-placeholder");
}

function getWcAuthHeader(): string | null {
  const key = (
    process.env.WC_CONSUMER_KEY ||
    process.env.WOOCOMMERCE_CONSUMER_KEY ||
    ""
  ).trim();
  const secret = (
    process.env.WC_CONSUMER_SECRET ||
    process.env.WOOCOMMERCE_CONSUMER_SECRET ||
    ""
  ).trim();
  if (!key || !secret) return null;
  return `Basic ${Buffer.from(`${key}:${secret}`).toString("base64")}`;
}

function buildLeanCategoryTree(raw: RawCategory[]): HeaderCategoryItem[] {
  const cleaned = raw
    .filter((c) => c.slug && c.slug.toLowerCase() !== "uncategorized")
    .map((c) => ({
      id: c.id,
      name: decodeHTML(c.name || ""),
      slug: c.slug,
      parent: Number(c.parent || 0),
      count: Number(c.count || 0),
    }));

  const byParent = new Map<number, typeof cleaned>();
  for (const cat of cleaned) {
    const list = byParent.get(cat.parent) || [];
    list.push(cat);
    byParent.set(cat.parent, list);
  }

  return (byParent.get(0) || [])
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((parent) => ({
      name: parent.name,
      slug: parent.slug,
      count: parent.count,
      children: (byParent.get(parent.id) || [])
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((child) => ({
          name: child.name,
          slug: child.slug,
          count: child.count,
        })),
    }));
}

/**
 * Fetches lean, serializable WooCommerce categories + featured product
 * for SiteHeader's morphing mega-menu. Revalidates every 5 minutes so static
 * routes remain fast while new WooCommerce categories appear automatically.
 */
export async function getHeaderMenuData(): Promise<HeaderMenuData> {
  let categories: HeaderCategoryItem[] = [];
  let featuredProduct: HeaderFeaturedProduct | null = null;
  let bespokeFeaturedImage: string | null = null;

  // 1) Fetch categories (wc/v3 if keys exist, else public Store API v1)
  try {
    const auth = getWcAuthHeader();
    let rawCats: RawCategory[] | null = null;

    if (auth) {
      const res = await fetch(
        `${WC_V3_API_URL}/products/categories?per_page=100&hide_empty=false`,
        {
          headers: { Authorization: auth, Accept: "application/json" },
          next: { revalidate: 300 },
        }
      );
      if (res.ok) {
        const data = (await res.json()) as unknown;
        if (Array.isArray(data)) rawCats = data as RawCategory[];
      }
    }

    if (!rawCats) {
      const res = await fetch(
        `${STORE_API_URL}/products/categories?per_page=100`,
        { next: { revalidate: 300 } }
      );
      if (res.ok) {
        const data = (await res.json()) as unknown;
        if (Array.isArray(data)) rawCats = data as RawCategory[];
      }
    }

    if (rawCats) {
      categories = buildLeanCategoryTree(rawCats);
    }
  } catch {
    categories = [];
  }

  // 2) Fetch featured / published product for the right-hand featured card
  try {
    let candidates: StoreProduct[] = [];

    const featuredRes = await fetch(
      `${STORE_API_URL}/products?featured=true&per_page=6`,
      { next: { revalidate: 300 } }
    );
    if (featuredRes.ok) {
      const rows = (await featuredRes.json()) as unknown;
      if (Array.isArray(rows) && rows.length > 0) {
        candidates = rows as StoreProduct[];
      }
    }

    if (candidates.length < 2) {
      const pubRes = await fetch(`${STORE_API_URL}/products?per_page=12`, {
        next: { revalidate: 300 },
      });
      if (pubRes.ok) {
        const rows = (await pubRes.json()) as unknown;
        if (Array.isArray(rows)) {
          const seenIds = new Set(candidates.map((p) => p.id));
          for (const item of rows as StoreProduct[]) {
            if (!seenIds.has(item.id)) candidates.push(item);
          }
        }
      }
    }

    const withRealImg = candidates
      .map((p) => {
        const img = (p.images || []).find((i) => isRealImageUrl(i.src));
        return img ? { product: p, img } : null;
      })
      .filter(
        (entry): entry is { product: StoreProduct; img: StoreProduct["images"][number] } =>
          entry !== null
      );

    if (withRealImg[0]) {
      const { product, img } = withRealImg[0];
      featuredProduct = {
        title: decodeHTML(product.name || ""),
        slug: product.slug,
        eyebrow: decodeHTML(
          product.categories?.[0]?.name || "Signature Fixture"
        ),
        image: img.src,
        imageAlt: decodeHTML(img.alt || product.name || "Parashar Lighting"),
      };
    }

    const second = withRealImg[1] || withRealImg[0];
    if (second) {
      bespokeFeaturedImage = second.img.src;
    }
  } catch {
    featuredProduct = null;
    bespokeFeaturedImage = null;
  }

  return {
    categories,
    featuredProduct,
    bespokeFeaturedImage,
  };
}
