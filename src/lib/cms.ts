import { decodeHTML } from "entities";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://marvelous-darkorchid-hippopotamus-97.hostingersite.com";

export const CMS_URL =
  process.env.NEXT_PUBLIC_CMS_URL?.replace(/\/+$/, "") ||
  `${SITE_URL}/cms`;

export const STORE_API_URL = `${CMS_URL}/wp-json/wc/store/v1`;
export const WP_API_URL = `${CMS_URL}/wp-json/wp/v2`;
export const WHATSAPP_NUMBER =
  (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919610844446").replace(/\D/g, "");

export interface ProductImage {
  id: number;
  src: string;
  thumbnail: string;
  name: string;
  alt: string;
}

export interface ProductCategoryRef {
  id: number;
  name: string;
  slug: string;
}

export interface ProductTagRef {
  id: number;
  name: string;
  slug: string;
}

export interface ProductBrandRef {
  id: number;
  name: string;
  slug: string;
}

export interface ProductPrices {
  price: string;
  regular_price: string;
  sale_price: string;
  currency_code: string;
  currency_symbol: string;
  currency_minor_unit: number;
}

export interface StoreProduct {
  id: number;
  name: string;
  slug: string;
  type: string;
  sku: string;
  short_description: string;
  description: string;
  on_sale: boolean;
  prices: ProductPrices;
  images: ProductImage[];
  categories: ProductCategoryRef[];
  tags: ProductTagRef[];
  brands?: ProductBrandRef[];
  is_purchasable: boolean;
  is_in_stock: boolean;
  is_on_backorder: boolean;
}

export interface StoreCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  count: number;
  image?: { src: string; alt: string } | null;
}

export interface BlogPost {
  id: number;
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  contentHtml: string;
  featuredImage: string | null;
  featuredAlt: string;
}

export function stripHtml(html: string): string {
  return decodeHTML(html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim());
}

export function formatMinorPrice(
  minorAmount: string | number,
  minorUnit = 2,
  symbol = "₹"
): string {
  const numeric = Number(minorAmount);
  if (!Number.isFinite(numeric) || numeric <= 0) {
    return "Price on request";
  }
  const value = numeric / Math.pow(10, minorUnit);
  return `${symbol}${value.toLocaleString("en-IN", {
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

function normalizeProduct(raw: StoreProduct): StoreProduct {
  return {
    ...raw,
    name: decodeHTML(raw.name || ""),
    prices: {
      ...raw.prices,
      currency_symbol: decodeHTML(raw.prices?.currency_symbol || "₹"),
    },
    categories: (raw.categories || []).map((c) => ({
      ...c,
      name: decodeHTML(c.name || ""),
    })),
    tags: (raw.tags || []).map((t) => ({
      ...t,
      name: decodeHTML(t.name || ""),
    })),
    brands: (raw.brands || []).map((b) => ({
      ...b,
      name: decodeHTML(b.name || ""),
    })),
    images: (raw.images || []).map((img) => ({
      ...img,
      alt: decodeHTML(img.alt || raw.name || "Parashar Handicrafts product"),
    })),
  };
}

export async function getProducts(params?: {
  category?: string;
  search?: string;
  perPage?: number;
}): Promise<StoreProduct[]> {
  const url = new URL(`${STORE_API_URL}/products`);
  url.searchParams.set("per_page", String(params?.perPage ?? 50));
  if (params?.category) url.searchParams.set("category", params.category);
  if (params?.search) url.searchParams.set("search", params.search);

  const res = await fetch(url.toString(), { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to fetch products (${res.status})`);
  }
  const data = (await res.json()) as StoreProduct[];
  return data.map(normalizeProduct);
}

export async function getProductBySlug(slug: string): Promise<StoreProduct | null> {
  const url = new URL(`${STORE_API_URL}/products`);
  url.searchParams.set("slug", slug);

  const res = await fetch(url.toString(), { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to fetch product "${slug}" (${res.status})`);
  }
  const data = (await res.json()) as StoreProduct[];
  if (!data.length) return null;
  return normalizeProduct(data[0]);
}

export async function getProductCategories(): Promise<StoreCategory[]> {
  const res = await fetch(`${STORE_API_URL}/products/categories?per_page=50`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch categories (${res.status})`);
  }
  const data = (await res.json()) as StoreCategory[];
  return data
    .filter((c) => c.slug !== "uncategorized")
    .map((c) => ({
      ...c,
      name: decodeHTML(c.name || ""),
      description: decodeHTML(c.description || ""),
    }));
}

interface RawWpPost {
  id: number;
  slug: string;
  date: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url?: string;
      alt_text?: string;
    }>;
  };
}

export async function getPosts(perPage = 6): Promise<BlogPost[]> {
  const url = `${WP_API_URL}/posts?per_page=${perPage}&_embed=wp:featuredmedia`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to fetch blog posts (${res.status})`);
  }
  const rows = (await res.json()) as RawWpPost[];
  return rows.map((p) => {
    const media = p._embedded?.["wp:featuredmedia"]?.[0];
    return {
      id: p.id,
      slug: p.slug,
      date: p.date,
      title: decodeHTML(p.title?.rendered || ""),
      excerpt: stripHtml(p.excerpt?.rendered || ""),
      contentHtml: p.content?.rendered || "",
      featuredImage: media?.source_url || null,
      featuredAlt: decodeHTML(media?.alt_text || p.title?.rendered || ""),
    };
  });
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const url = `${WP_API_URL}/posts?slug=${encodeURIComponent(slug)}&_embed=wp:featuredmedia`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to fetch post "${slug}" (${res.status})`);
  }
  const rows = (await res.json()) as RawWpPost[];
  if (!rows.length) return null;
  const p = rows[0];
  const media = p._embedded?.["wp:featuredmedia"]?.[0];
  return {
    id: p.id,
    slug: p.slug,
    date: p.date,
    title: decodeHTML(p.title?.rendered || ""),
    excerpt: stripHtml(p.excerpt?.rendered || ""),
    contentHtml: p.content?.rendered || "",
    featuredImage: media?.source_url || null,
    featuredAlt: decodeHTML(media?.alt_text || p.title?.rendered || ""),
  };
}

export interface CartOrderItem {
  id: number;
  name: string;
  slug: string;
  quantity: number;
  priceMinor: number;
  currencyMinorUnit: number;
  currencySymbol: string;
}

export function buildWhatsAppOrderUrl(items: CartOrderItem[]): string {
  const lines = [
    "Namaste Parashar Handicrafts! I would like to place an order / enquire about:",
    "",
  ];

  let totalMinor = 0;
  let hasUnpriced = false;
  const symbol = items[0]?.currencySymbol || "₹";
  const minorUnit = items[0]?.currencyMinorUnit ?? 2;

  items.forEach((item, index) => {
    const unitLabel = formatMinorPrice(
      item.priceMinor,
      item.currencyMinorUnit,
      item.currencySymbol
    );
    if (item.priceMinor > 0) {
      totalMinor += item.priceMinor * item.quantity;
    } else {
      hasUnpriced = true;
    }
    lines.push(
      `${index + 1}. ${item.name} × ${item.quantity} (${unitLabel}) — ${SITE_URL}/product/${item.slug}`
    );
  });

  lines.push("");
  if (totalMinor > 0) {
    const totalFormatted = formatMinorPrice(totalMinor, minorUnit, symbol);
    lines.push(
      hasUnpriced
        ? `Estimated subtotal (priced items): ${totalFormatted} (+ price-on-request items)`
        : `Estimated Total: ${totalFormatted}`
    );
  } else {
    lines.push("Please share pricing & availability for these pieces.");
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

/**
 * Future Razorpay / WooCommerce hosted checkout handoff URL.
 * Ready for Phase 2+ if Razorpay is enabled in WooCommerce -> Settings -> Payments.
 */
export function buildWooBulkCheckoutUrl(items: Pick<CartOrderItem, "id" | "quantity">[]): string {
  const bulk = items.map((i) => `${i.id}:${i.quantity}`).join(",");
  return `${CMS_URL}/?add-to-cart-bulk=${encodeURIComponent(bulk)}`;
}
