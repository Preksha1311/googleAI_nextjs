import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import {
  getAllProducts,
  getProductBySlug,
  getProductVariations,
  SITE_URL,
  stripHtml,
} from "@/lib/cms";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = "force-dynamic";

function isRealImageUrl(src?: string | null): src is string {
  if (!src) return false;
  return !src.toLowerCase().includes("woocommerce-placeholder");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  const summary =
    stripHtml(product.short_description || product.description || "") ||
    `${product.name} handcrafted by Parashar Lighting in Jaipur.`;
  const canonicalUrl = `${SITE_URL}/products/${product.slug}`;
  const primaryImage = (product.images || []).find((img) =>
    isRealImageUrl(img.src)
  )?.src;

  return {
    title: product.name,
    description: summary.slice(0, 155),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${product.name} | Parashar Lighting`,
      description: summary.slice(0, 155),
      url: canonicalUrl,
      type: "website",
      ...(primaryImage ? { images: [{ url: primaryImage, alt: product.name }] } : {}),
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, allProducts] = await Promise.all([
    getProductBySlug(slug),
    getAllProducts(),
  ]);

  if (!product) {
    notFound();
  }

  const variations = await getProductVariations(product);
  const related = allProducts.filter((p) => p.id !== product.id).slice(0, 3);

  const canonicalUrl = `${SITE_URL}/products/${product.slug}`;
  const descriptionText =
    stripHtml(product.short_description || product.description || "") ||
    `${product.name} handcrafted by Parashar Lighting in Jaipur.`;
  const validImages = (product.images || [])
    .map((img) => img.src)
    .filter(isRealImageUrl);

  const minorPrice = Number(product.prices?.price || 0);
  const minorUnit = product.prices?.currency_minor_unit ?? 2;
  const numericPrice =
    Number.isFinite(minorPrice) && minorPrice > 0
      ? (minorPrice / Math.pow(10, minorUnit)).toFixed(2)
      : null;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: descriptionText,
    ...(validImages.length > 0 ? { image: validImages } : {}),
    ...(product.sku ? { sku: product.sku } : {}),
    brand: {
      "@type": "Brand",
      name: "Parashar Lighting",
    },
    url: canonicalUrl,
    ...(numericPrice
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: product.prices?.currency_code || "INR",
            price: numericPrice,
            availability: product.is_in_stock
              ? "https://schema.org/InStock"
              : "https://schema.org/MadeToOrder",
            url: canonicalUrl,
          },
        }
      : {}),
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex items-center gap-2 text-sm text-muted-foreground"
      >
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 font-medium text-foreground hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>
        <span aria-hidden="true">/</span>
        <span className="truncate text-foreground">{product.name}</span>
      </nav>

      <ProductDetailClient product={product} variations={variations} />

      {related.length > 0 && (
        <section className="mt-16 border-t border-border pt-12">
          <h2 className="mb-8 font-display text-3xl font-bold text-foreground">
            More from Parashar Lighting
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
