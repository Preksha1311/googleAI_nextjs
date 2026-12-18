import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import {
  formatMinorPrice,
  getProductBySlug,
  getProducts,
  stripHtml,
} from "@/lib/cms";
import { AddToCartControls } from "@/components/AddToCartControls";
import { ProductCard } from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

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
    `${product.name} from Parashar Handicrafts.`;
  return {
    title: product.name,
    description: summary.slice(0, 155),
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
    getProducts({ perPage: 6 }),
  ]);

  if (!product) {
    notFound();
  }

  const images =
    product.images && product.images.length > 0
      ? product.images
      : [
          {
            id: 0,
            src: "/logo-mark.svg",
            thumbnail: "/logo-mark.svg",
            name: product.name,
            alt: product.name,
          },
        ];

  const priceText = formatMinorPrice(
    product.prices?.price || "0",
    product.prices?.currency_minor_unit ?? 2,
    product.prices?.currency_symbol || "₹"
  );
  const related = allProducts.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-[var(--color-muted)]">
        <Link
          href="/catalog"
          className="inline-flex items-center gap-1.5 font-medium text-[var(--color-primary)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Catalog
        </Link>
        <span aria-hidden="true">/</span>
        <span className="truncate text-[var(--color-text)]">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Image Gallery */}
        <div className="space-y-4 lg:col-span-6">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)]">
            <img
              src={images[0].src}
              alt={images[0].alt || product.name}
              className="h-full w-full object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {images.slice(1, 5).map((img) => (
                <div
                  key={img.id}
                  className="aspect-square overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
                >
                  <img
                    src={img.thumbnail || img.src}
                    alt={img.alt || product.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            {product.categories.map((cat) => (
              <Badge key={cat.id} variant="secondary">
                {cat.name}
              </Badge>
            ))}
            {product.brands?.map((brand) => (
              <Badge key={brand.id} variant="outline">
                {brand.name}
              </Badge>
            ))}
          </div>

          <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl">
            {product.name}
          </h1>

          <div className="flex flex-wrap items-center gap-4">
            <p className="text-3xl font-bold text-[var(--color-primary)]">
              {priceText}
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-surface)] px-3 py-1 text-xs font-semibold text-[var(--color-text)]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#1E6B47]" />
              {product.is_in_stock ? "In Stock" : "Made to Order"}
            </span>
          </div>

          {product.sku && (
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-muted)]">
              SKU: {product.sku}
            </p>
          )}

          {product.short_description && (
            <div
              className="prose prose-stone max-w-none text-base leading-relaxed text-[var(--color-text)]"
              dangerouslySetInnerHTML={{ __html: product.short_description }}
            />
          )}

          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">
            <AddToCartControls product={product} />
          </div>

          {product.description && (
            <div className="space-y-2 border-t border-[var(--color-border)] pt-6">
              <h2 className="font-display text-2xl font-semibold">
                Product Details
              </h2>
              <div
                className="space-y-3 text-sm leading-relaxed text-[var(--color-muted)] [&_p]:mb-3"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />
            </div>
          )}

          {product.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {product.tags.map((tag) => (
                <Badge key={tag.id} variant="outline">
                  #{tag.name}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-[var(--color-border)] pt-12">
          <h2 className="mb-8 font-display text-3xl font-bold">
            More from Parashar Handicrafts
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
