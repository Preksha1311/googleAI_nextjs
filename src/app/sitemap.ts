import type { MetadataRoute } from "next";
import { getAllProducts, getPostsByCategorySlug } from "@/lib/cms";

export const revalidate = 3600;

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://parasharlighting.com";

function isRealImageUrl(src?: string | null): src is string {
  if (!src) return false;
  return !src.toLowerCase().includes("woocommerce-placeholder");
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/products`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/collections`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/projects`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/stories`, lastModified: now, changeFrequency: "weekly", priority: 0.75 },
    { url: `${SITE_URL}/about-us`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/contact-us`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/careers`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/shipping-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/terms-and-conditions`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
  ];

  const productRoutes: MetadataRoute.Sitemap = [];
  try {
    const products = await getAllProducts();
    for (const product of products) {
      const primaryImage = (product.images || []).find((img) =>
        isRealImageUrl(img.src)
      )?.src;
      productRoutes.push({
        url: `${SITE_URL}/products/${product.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.85,
        ...(primaryImage ? { images: [primaryImage] } : {}),
      });
    }
  } catch {
    // Keep static routes even if CMS is temporarily unreachable during build
  }

  const storyRoutes: MetadataRoute.Sitemap = [];
  try {
    const posts = await getPostsByCategorySlug("stories", 50);
    for (const post of posts) {
      storyRoutes.push({
        url: `${SITE_URL}/stories/${post.slug}`,
        lastModified: post.date ? new Date(post.date) : now,
        changeFrequency: "monthly",
        priority: 0.65,
        ...(isRealImageUrl(post.featuredImage)
          ? { images: [post.featuredImage] }
          : {}),
      });
    }
  } catch {
    // Ignore optional story errors
  }

  return [...staticRoutes, ...productRoutes, ...storyRoutes];
}
