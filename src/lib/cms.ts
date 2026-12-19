import { decodeHTML } from "entities";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://parasharlighting.com";

export const CMS_URL =
  process.env.NEXT_PUBLIC_CMS_URL?.replace(/\/+$/, "") ||
  "https://marvelous-darkorchid-hippopotamus-97.hostingersite.com/cms";

export const STORE_API_URL = `${CMS_URL}/wp-json/wc/store/v1`;
export const WC_V3_API_URL = `${CMS_URL}/wp-json/wc/v3`;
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
  slug?: string;
  taxonomy?: string;
  has_variations?: boolean;
  terms?: ProductAttributeTerm[];
  options?: string[];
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

export interface CategoryTreeNode {
  id: number;
  name: string;
  slug: string;
  parent: number;
  count: number;
  children: CategoryTreeNode[];
  descendantSlugs: string[];
}

export interface AttributeFilterOption {
  id: number;
  name: string;
  slug: string;
  count: number;
}

export interface ProductFilterConfig {
  source: "wc/v3" | "wc/store/v1";
  categories: CategoryTreeNode[];
  materials: AttributeFilterOption[];
  finishes: AttributeFilterOption[];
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
      options: Array.isArray(a.options)
        ? a.options.map((opt) => decodeHTML(String(opt)))
        : undefined,
    })),
    images: (raw.images || []).map((img) => ({
      ...img,
      alt: decodeHTML(img.alt || raw.name || "Parashar Lighting product"),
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

export function slugifyFilterValue(value: string): string {
  return decodeHTML(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getWcV3AuthHeader(): string | null {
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

async function fetchPaginatedWoo<T>(
  baseUrl: string,
  extraParams: Record<string, string> = {},
  authHeader?: string | null
): Promise<T[] | null> {
  const all: T[] = [];
  let page = 1;
  let totalPages = 1;

  while (page <= totalPages && page <= 20) {
    const url = new URL(baseUrl);
    url.searchParams.set("per_page", "100");
    url.searchParams.set("page", String(page));
    for (const [k, v] of Object.entries(extraParams)) {
      url.searchParams.set(k, v);
    }

    const headers: Record<string, string> = { Accept: "application/json" };
    if (authHeader) {
      headers.Authorization = authHeader;
    }

    const res = await fetch(url.toString(), {
      cache: "no-store",
      headers,
    });
    if (!res.ok) return null;

    const headerPages = Number(res.headers.get("X-WP-TotalPages") || "1");
    if (Number.isFinite(headerPages) && headerPages > totalPages) {
      totalPages = headerPages;
    }

    const rows = (await res.json()) as unknown;
    if (!Array.isArray(rows)) return null;
    all.push(...(rows as T[]));
    if (rows.length < 100) break;
    page += 1;
  }

  return all;
}

interface RawWooCategory {
  id: number;
  name: string;
  slug: string;
  parent: number;
  count?: number;
}

interface RawWooAttribute {
  id: number;
  name: string;
  slug?: string;
  taxonomy?: string;
}

interface RawWooAttributeTerm {
  id: number;
  name: string;
  slug: string;
  count?: number;
}

function buildCategoryTree(rawCategories: RawWooCategory[]): CategoryTreeNode[] {
  const cleaned = rawCategories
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

  const buildNode = (
    cat: (typeof cleaned)[number],
    visited: Set<number>
  ): CategoryTreeNode => {
    const nextVisited = new Set(visited);
    nextVisited.add(cat.id);

    const rawChildren = (byParent.get(cat.id) || [])
      .filter((child) => !nextVisited.has(child.id))
      .sort((a, b) => a.name.localeCompare(b.name));

    const children = rawChildren.map((child) => buildNode(child, nextVisited));
    const descendantSet = new Set<string>([cat.slug.toLowerCase()]);
    for (const child of children) {
      for (const s of child.descendantSlugs) {
        descendantSet.add(s);
      }
    }

    return {
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      parent: cat.parent,
      count: cat.count,
      children,
      descendantSlugs: Array.from(descendantSet),
    };
  };

  const roots = (byParent.get(0) || []).sort((a, b) =>
    a.name.localeCompare(b.name)
  );
  return roots.map((root) => buildNode(root, new Set<number>()));
}

function matchesTargetAttribute(
  attr: { name?: string; slug?: string; taxonomy?: string },
  target: "material" | "finish"
): boolean {
  const name = decodeHTML(attr.name || "").trim().toLowerCase();
  const slug = (attr.slug || "").trim().toLowerCase();
  const taxonomy = (attr.taxonomy || "").trim().toLowerCase();
  return (
    taxonomy === `pa_${target}` ||
    taxonomy === target ||
    slug === `pa_${target}` ||
    slug === target ||
    name === target
  );
}

function collectLocalAttributeOptions(
  products: StoreProduct[],
  target: "material" | "finish"
): AttributeFilterOption[] {
  const map = new Map<string, AttributeFilterOption>();
  let syntheticId = -1;

  for (const product of products) {
    const attrs = (product.attributes || []).filter((a) =>
      matchesTargetAttribute(a, target)
    );
    const seenForProduct = new Set<string>();

    for (const attr of attrs) {
      // Store API v1 shape: terms: [{ id, name, slug }]
      for (const term of attr.terms || []) {
        const slug = (term.slug || slugifyFilterValue(term.name)).toLowerCase();
        if (!slug || seenForProduct.has(slug)) continue;
        seenForProduct.add(slug);
        const prev = map.get(slug);
        map.set(slug, {
          id: term.id || prev?.id || syntheticId--,
          name: decodeHTML(term.name || slug),
          slug,
          count: (prev?.count || 0) + 1,
        });
      }

      // WooCommerce REST v3 shape: options: string[]
      for (const option of attr.options || []) {
        const label = decodeHTML(String(option || "")).trim();
        const slug = slugifyFilterValue(label);
        if (!label || !slug || seenForProduct.has(slug)) continue;
        seenForProduct.add(slug);
        const prev = map.get(slug);
        map.set(slug, {
          id: prev?.id || syntheticId--,
          name: label,
          slug,
          count: (prev?.count || 0) + 1,
        });
      }
    }
  }

  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Extracts normalized attribute tokens (slugs) for a product for Material or Finish.
 * Supports both Store API v1 (`terms: [{ id, name, slug }]`) and wc/v3 (`options: string[]`).
 */
export function extractProductAttributeSlugs(
  product: StoreProduct,
  target: "material" | "finish"
): string[] {
  const tokens = new Set<string>();
  const attrs = (product.attributes || []).filter((a) =>
    matchesTargetAttribute(a, target)
  );

  for (const attr of attrs) {
    for (const term of attr.terms || []) {
      if (term.slug) tokens.add(term.slug.toLowerCase());
      if (term.name) {
        const slugged = slugifyFilterValue(term.name);
        if (slugged) tokens.add(slugged);
      }
    }
    for (const opt of attr.options || []) {
      const slugged = slugifyFilterValue(String(opt || ""));
      if (slugged) tokens.add(slugged);
    }
  }

  return Array.from(tokens);
}

/**
 * Fetches live WooCommerce filter options:
 * A. Category -> Subcategory (hierarchical tree)
 * B. Material (pa_material / material global attribute terms, or product attribute fallback)
 * C. Finish (pa_finish / finish global attribute terms, or product attribute fallback)
 *
 * Uses authenticated wc/v3 (hide_empty=false) if server-side keys exist,
 * otherwise falls back cleanly to the public Store API v1.
 */
export async function getProductFilterConfig(
  products: StoreProduct[]
): Promise<ProductFilterConfig> {
  const authHeader = getWcV3AuthHeader();
  let source: "wc/v3" | "wc/store/v1" = "wc/store/v1";
  let rawCategories: RawWooCategory[] | null = null;
  let rawAttributes: RawWooAttribute[] | null = null;

  if (authHeader) {
    try {
      const [v3Cats, v3Attrs] = await Promise.all([
        fetchPaginatedWoo<RawWooCategory>(
          `${WC_V3_API_URL}/products/categories`,
          { hide_empty: "false" },
          authHeader
        ),
        fetchPaginatedWoo<RawWooAttribute>(
          `${WC_V3_API_URL}/products/attributes`,
          {},
          authHeader
        ),
      ]);
      if (v3Cats !== null && v3Attrs !== null) {
        source = "wc/v3";
        rawCategories = v3Cats;
        rawAttributes = v3Attrs;
      }
    } catch {
      // Fall back to Store API v1 below
    }
  }

  if (rawCategories === null || rawAttributes === null) {
    source = "wc/store/v1";
    try {
      const [storeCats, storeAttrs] = await Promise.all([
        fetchPaginatedWoo<RawWooCategory>(`${STORE_API_URL}/products/categories`),
        fetchPaginatedWoo<RawWooAttribute>(`${STORE_API_URL}/products/attributes`),
      ]);
      rawCategories = storeCats || [];
      rawAttributes = storeAttrs || [];
    } catch {
      rawCategories = [];
      rawAttributes = [];
    }
  }

  const fetchTermsForTarget = async (
    target: "material" | "finish"
  ): Promise<AttributeFilterOption[]> => {
    const matchedAttr = (rawAttributes || []).find((a) =>
      matchesTargetAttribute(a, target)
    );

    if (matchedAttr) {
      try {
        const termsUrl =
          source === "wc/v3"
            ? `${WC_V3_API_URL}/products/attributes/${matchedAttr.id}/terms`
            : `${STORE_API_URL}/products/attributes/${matchedAttr.id}/terms`;
        const rawTerms = await fetchPaginatedWoo<RawWooAttributeTerm>(
          termsUrl,
          source === "wc/v3" ? { hide_empty: "false" } : {},
          source === "wc/v3" ? authHeader : null
        );
        if (rawTerms && rawTerms.length > 0) {
          return rawTerms
            .map((t) => ({
              id: t.id,
              name: decodeHTML(t.name || t.slug),
              slug: t.slug.toLowerCase(),
              count: Number(t.count || 0),
            }))
            .sort((a, b) => a.name.localeCompare(b.name));
        }
      } catch {
        // Fall through to local attribute collection
      }
    }

    return collectLocalAttributeOptions(products, target);
  };

  const [materials, finishes] = await Promise.all([
    fetchTermsForTarget("material"),
    fetchTermsForTarget("finish"),
  ]);

  return {
    source,
    categories: buildCategoryTree(rawCategories || []),
    materials,
    finishes,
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
    "Namaste Parashar Lighting! Here is my Inquiry Board:",
    "",
  ];

  items.forEach((item, index) => {
    const variant = item.variantLabel ? ` (${item.variantLabel})` : "";
    const sku = item.sku ? ` [SKU: ${item.sku}]` : "";
    const price = formatOptionalPrice(
      item.priceMinor,
      item.currencyMinorUnit ?? 2,
      item.currencySymbol || "₹"
    );
    const pricePart = price ? ` — ${price}` : "";
    lines.push(
      `${index + 1}. ${item.name}${variant}${sku} × ${item.quantity}${pricePart}\n   ${item.productUrl}`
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
    "Namaste Parashar Lighting! I'd like to inquire about this piece:",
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
