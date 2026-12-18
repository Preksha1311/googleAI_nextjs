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

export interface ProductAttributeTerm {
  id: number;
  name: string;
  slug: string;
}

export interface ProductAttribute {
  id: number;
  name: string;
  taxonomy: string;
  has_variations: boolean;
  terms: ProductAttributeTerm[];
}

export interface ProductVariationRef {
  id: number;
  attributes: Array<{ name: string; value: string }>;
}

export interface ProductVariationDetail {
  id: number;
  name: string;
  sku: string;
  priceMinor: number;
  currencySymbol: string;
  currencyMinorUnit: number;
  image?: string;
  attributes: Array<{ name: string; value: string }>;
  label: string;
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
  attributes?: ProductAttribute[];
  variations?: ProductVariationRef[];
  has_options?: boolean;
  is_purchasable: boolean;
  is_in_stock: boolean;
  is_on_backorder: boolean;
  weight?: string;
  dimensions?: {
    length?: string;
    width?: string;
    height?: string;
  };
  formatted_weight?: string;
  formatted_dimensions?: string;
}

export interface FilterOption {
  slug: string;
  name: string;
  count: number;
}

export interface ThreeWayFilterConfig {
  spatial: { options: FilterOption[]; source: "attribute" | "fallback" };
  fixture: { options: FilterOption[]; source: "attribute" | "fallback" };
  style: { options: FilterOption[]; source: "attribute" | "fallback" };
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
  categories: string[];
}

export function stripHtml(html: string): string {
  return decodeHTML(html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim());
}

/**
 * Returns formatted price string ONLY when price is present and > 0;
 * otherwise returns null so UI can hide empty/zero prices cleanly.
 */
export function formatOptionalPrice(
  minorAmount: string | number | undefined | null,
  minorUnit = 2,
  symbol = "₹"
): string | null {
  if (minorAmount === undefined || minorAmount === null || minorAmount === "") {
    return null;
  }
  const numeric = Number(minorAmount);
  if (!Number.isFinite(numeric) || numeric <= 0) {
    return null;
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
    attributes: (raw.attributes || []).map((a) => ({
      ...a,
      name: decodeHTML(a.name || ""),
      terms: (a.terms || []).map((t) => ({
        ...t,
        name: decodeHTML(t.name || ""),
      })),
    })),
    images: (raw.images || []).map((img) => ({
      ...img,
      alt: decodeHTML(img.alt || raw.name || "Parashar Handicrafts product"),
    })),
  };
}

/**
 * Fetches ALL published WooCommerce products server-side, handling pagination.
 */
export async function getAllProducts(): Promise<StoreProduct[]> {
  const all: StoreProduct[] = [];
  let page = 1;
  let totalPages = 1;

  while (page <= totalPages && page <= 10) {
    const url = `${STORE_API_URL}/products?per_page=100&page=${page}`;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) {
      throw new Error(`Failed to fetch products page ${page} (${res.status})`);
    }
    const headerPages = Number(res.headers.get("X-WP-TotalPages") || "1");
    if (Number.isFinite(headerPages) && headerPages > totalPages) {
      totalPages = headerPages;
    }
    const rows = (await res.json()) as StoreProduct[];
    all.push(...rows.map(normalizeProduct));
    if (rows.length < 100) break;
    page += 1;
  }

  return all;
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

/**
 * Loads variations for a variable product.
 * Attempts `/products/{id}/variations` first, then falls back cleanly to Store API `product.variations`.
 */
export async function getProductVariations(
  product: StoreProduct
): Promise<ProductVariationDetail[]> {
  if (
    product.type !== "variable" &&
    !product.has_options &&
    (!product.variations || product.variations.length === 0)
  ) {
    return [];
  }

  // Try /products/{id}/variations endpoint first if exposed
  try {
    const res = await fetch(
      `${STORE_API_URL}/products/${product.id}/variations?per_page=50`,
      { cache: "no-store" }
    );
    if (res.ok) {
      const rows = (await res.json()) as Array<{
        id: number;
        name?: string;
        sku?: string;
        prices?: ProductPrices;
        images?: ProductImage[];
        attributes?: Array<{ name: string; value?: string; option?: string }>;
      }>;
      if (Array.isArray(rows) && rows.length > 0) {
        return rows.map((v) => {
          const attrs = (v.attributes || []).map((a) => ({
            name: decodeHTML(a.name || ""),
            value: decodeHTML(a.value || a.option || "Default"),
          }));
          return {
            id: v.id,
            name: decodeHTML(v.name || product.name),
            sku: v.sku || product.sku || "",
            priceMinor: Number(v.prices?.price || product.prices?.price || 0),
            currencySymbol: decodeHTML(
              v.prices?.currency_symbol || product.prices?.currency_symbol || "₹"
            ),
            currencyMinorUnit:
              v.prices?.currency_minor_unit ??
              product.prices?.currency_minor_unit ??
              2,
            image: v.images?.[0]?.src || product.images?.[0]?.src,
            attributes: attrs,
            label:
              attrs.map((a) => `${a.name}: ${a.value}`).join(" / ") ||
              `Variant #${v.id}`,
          };
        });
      }
    }
  } catch {
    // Fall back to embedded Store API variations below
  }

  const refs = product.variations || [];
  if (refs.length === 0) return [];

  const detailed = await Promise.all(
    refs.slice(0, 24).map(async (ref) => {
      const fallbackAttrs = (ref.attributes || []).map((a) => ({
        name: decodeHTML(a.name || ""),
        value: decodeHTML(a.value || "Any"),
      }));
      const label =
        fallbackAttrs.map((a) => `${a.name}: ${a.value}`).join(" / ") ||
        `Variant #${ref.id}`;

      try {
        const res = await fetch(`${STORE_API_URL}/products/${ref.id}`, {
          cache: "no-store",
        });
        if (res.ok) {
          const v = normalizeProduct((await res.json()) as StoreProduct);
          return {
            id: v.id,
            name: v.name || product.name,
            sku: v.sku || product.sku || "",
            priceMinor: Number(v.prices?.price || product.prices?.price || 0),
            currencySymbol:
              v.prices?.currency_symbol || product.prices?.currency_symbol || "₹",
            currencyMinorUnit:
              v.prices?.currency_minor_unit ??
              product.prices?.currency_minor_unit ??
              2,
            image: v.images?.[0]?.src || product.images?.[0]?.src,
            attributes: fallbackAttrs,
            label,
          };
        }
      } catch {
        // Use ref fallback
      }

      return {
        id: ref.id,
        name: product.name,
        sku: product.sku || "",
        priceMinor: Number(product.prices?.price || 0),
        currencySymbol: product.prices?.currency_symbol || "₹",
        currencyMinorUnit: product.prices?.currency_minor_unit ?? 2,
        image: product.images?.[0]?.src,
        attributes: fallbackAttrs,
        label,
      };
    })
  );

  return detailed;
}

/**
 * Extracts filter tokens for a product across the 3 groups:
 * - spatial -> pa_spatial (fallback: tags/categories matching space keywords)
 * - fixture -> pa_fixture (fallback: WooCommerce product categories)
 * - style   -> pa_style-theme (fallback: WooCommerce product tags)
 */
export function getProductFilterSlugs(
  product: StoreProduct,
  config: ThreeWayFilterConfig
): { spatial: string[]; fixture: string[]; style: string[] } {
  const attrTerms = (taxonomy: string) =>
    (product.attributes || [])
      .filter((a) => a.taxonomy?.toLowerCase() === taxonomy)
      .flatMap((a) => a.terms.map((t) => t.slug));

  const spatialAttr = attrTerms("pa_spatial");
  const fixtureAttr = attrTerms("pa_fixture");
  const styleAttr = attrTerms("pa_style-theme");

  const spatial =
    config.spatial.source === "attribute"
      ? spatialAttr
      : [
          ...product.categories.map((c) => c.slug),
          ...product.tags.map((t) => t.slug),
        ];

  const fixture =
    config.fixture.source === "attribute"
      ? fixtureAttr
      : product.categories.map((c) => c.slug);

  const style =
    config.style.source === "attribute"
      ? styleAttr
      : product.tags.map((t) => t.slug);

  return { spatial, fixture, style };
}

export function buildThreeWayFilters(
  products: StoreProduct[]
): ThreeWayFilterConfig {
  const collectTaxonomy = (taxonomy: string): FilterOption[] => {
    const map = new Map<string, FilterOption>();
    for (const p of products) {
      const attrs = (p.attributes || []).filter(
        (a) => a.taxonomy?.toLowerCase() === taxonomy
      );
      const seen = new Set<string>();
      for (const a of attrs) {
        for (const t of a.terms) {
          if (seen.has(t.slug)) continue;
          seen.add(t.slug);
          const prev = map.get(t.slug);
          map.set(t.slug, {
            slug: t.slug,
            name: t.name,
            count: (prev?.count || 0) + 1,
          });
        }
      }
    }
    return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
  };

  const collectCategories = (): FilterOption[] => {
    const map = new Map<string, FilterOption>();
    for (const p of products) {
      for (const c of p.categories || []) {
        if (c.slug === "uncategorized") continue;
        const prev = map.get(c.slug);
        map.set(c.slug, {
          slug: c.slug,
          name: c.name,
          count: (prev?.count || 0) + 1,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
  };

  const collectTags = (): FilterOption[] => {
    const map = new Map<string, FilterOption>();
    for (const p of products) {
      for (const t of p.tags || []) {
        const prev = map.get(t.slug);
        map.set(t.slug, {
          slug: t.slug,
          name: t.name,
          count: (prev?.count || 0) + 1,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
  };

  const spatialAttr = collectTaxonomy("pa_spatial");
  const fixtureAttr = collectTaxonomy("pa_fixture");
  const styleAttr = collectTaxonomy("pa_style-theme");

  const fallbackCategories = collectCategories();
  const fallbackTags = collectTags();

  return {
    spatial:
      spatialAttr.length > 0
        ? { options: spatialAttr, source: "attribute" }
        : { options: fallbackCategories, source: "fallback" },
    fixture:
      fixtureAttr.length > 0
        ? { options: fixtureAttr, source: "attribute" }
        : { options: fallbackCategories, source: "fallback" },
    style:
      styleAttr.length > 0
        ? { options: styleAttr, source: "attribute" }
        : { options: fallbackTags, source: "fallback" },
  };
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
    "wp:term"?: Array<Array<{ slug?: string; name?: string }>>;
  };
}

function normalizePost(p: RawWpPost): BlogPost {
  const media = p._embedded?.["wp:featuredmedia"]?.[0];
  const terms = p._embedded?.["wp:term"]?.[0] || [];
  return {
    id: p.id,
    slug: p.slug,
    date: p.date,
    title: decodeHTML(p.title?.rendered || ""),
    excerpt: stripHtml(p.excerpt?.rendered || ""),
    contentHtml: p.content?.rendered || "",
    featuredImage: media?.source_url || null,
    featuredAlt: decodeHTML(media?.alt_text || p.title?.rendered || ""),
    categories: terms.map((t) => decodeHTML(t.name || "")).filter(Boolean),
  };
}

export async function getPostsByCategorySlug(
  categorySlug: string,
  perPage = 24
): Promise<BlogPost[]> {
  try {
    const catRes = await fetch(
      `${WP_API_URL}/categories?slug=${encodeURIComponent(categorySlug)}`,
      { cache: "no-store" }
    );
    if (!catRes.ok) return [];
    const cats = (await catRes.json()) as Array<{ id: number }>;
    if (!cats.length) return [];

    const postsRes = await fetch(
      `${WP_API_URL}/posts?_embed&categories=${cats[0].id}&per_page=${perPage}`,
      { cache: "no-store" }
    );
    if (!postsRes.ok) return [];
    const rows = (await postsRes.json()) as RawWpPost[];
    return rows.map(normalizePost);
  } catch {
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const res = await fetch(
    `${WP_API_URL}/posts?slug=${encodeURIComponent(slug)}&_embed`,
    { cache: "no-store" }
  );
  if (!res.ok) return null;
  const rows = (await res.json()) as RawWpPost[];
  if (!rows.length) return null;
  return normalizePost(rows[0]);
}

export interface BoardInquiryItem {
  type: "product" | "project";
  id: number;
  name: string;
  slug: string;
  sku?: string;
  variantLabel?: string;
  quantity: number;
  productUrl: string;
  priceMinor?: number;
  currencyMinorUnit?: number;
  currencySymbol?: string;
}

export function buildBoardWhatsAppUrl(items: BoardInquiryItem[]): string {
  const lines = [
    "Namaste Parashar Handicrafts! Here is my Inquiry Board:",
    "",
  ];

  items.forEach((item, index) => {
    const kind = item.type === "project" ? "[Project Ref] " : "";
    const variant = item.variantLabel ? ` (${item.variantLabel})` : "";
    const sku = item.sku ? ` [SKU: ${item.sku}]` : "";
    const price = formatOptionalPrice(
      item.priceMinor,
      item.currencyMinorUnit ?? 2,
      item.currencySymbol || "₹"
    );
    const pricePart = price ? ` — ${price}` : "";
    lines.push(
      `${index + 1}. ${kind}${item.name}${variant}${sku} × ${item.quantity}${pricePart}\n   ${item.productUrl}`
    );
  });

  lines.push("", "Please share pricing, lead time, and customization options.");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildSingleProductWhatsAppUrl(params: {
  name: string;
  slug: string;
  variantLabel?: string;
  sku?: string;
  quantity: number;
  priceLabel?: string | null;
}): string {
  const productUrl = `${SITE_URL}/products/${params.slug}`;
  const lines = [
    "Namaste Parashar Handicrafts! I'd like to inquire about this piece:",
    "",
    `Product: ${params.name}`,
  ];
  if (params.variantLabel) lines.push(`Variant: ${params.variantLabel}`);
  if (params.sku) lines.push(`SKU: ${params.sku}`);
  lines.push(`Quantity: ${params.quantity}`);
  if (params.priceLabel) lines.push(`Listed Price: ${params.priceLabel}`);
  lines.push(`Link: ${productUrl}`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

/**
 * Future Razorpay / WooCommerce hosted checkout handoff URL.
 */
export function buildWooBulkCheckoutUrl(
  items: Array<{ id: number; quantity: number }>
): string {
  const bulk = items.map((i) => `${i.id}:${i.quantity}`).join(",");
  return `${CMS_URL}/?add-to-cart-bulk=${encodeURIComponent(bulk)}`;
}
