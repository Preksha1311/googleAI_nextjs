import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import {
  getAllProducts,
  getProductBySlug,
  getProductVariations,
  stripHtml,
} from "@/lib/cms";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";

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
    getAllProducts(),
  ]);

  if (!product) {
    notFound();
  }

  const variations = await getProductVariations(product);
  const related = allProducts.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex items-center gap-2 text-sm text-[var(--color-muted)]"
      >
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 font-medium text-[var(--color-primary)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>
        <span aria-hidden="true">/</span>
        <span className="truncate text-[var(--color-text)]">{product.name}</span>
      </nav>

      <ProductDetailClient product={product} variations={variations} />

      {related.length > 0 && (
        <section className="mt-16 border-t border-[var(--color-border)] pt-12">
          <h2 className="mb-8 font-display text-3xl font-bold text-[var(--color-text)]">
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
