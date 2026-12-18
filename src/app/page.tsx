import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, LampDesk, MessageCircle, Sparkles } from "lucide-react";
import {
  formatMinorPrice,
  getPosts,
  getProducts,
  WHATSAPP_NUMBER,
} from "@/lib/cms";
import { Spotlight } from "@/components/aceternity/spotlight";
import { BentoGrid, BentoGridItem } from "@/components/aceternity/bento-grid";
import { ProductCard } from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [products, posts] = await Promise.all([
    getProducts({ perPage: 6 }),
    getPosts(3),
  ]);

  const featuredProducts = products.slice(0, 6);
  const spotlightProduct = featuredProducts[0] || null;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Namaste Parashar Handicrafts! I would love to explore your handcrafted lighting collection."
  )}`;

  return (
    <div>
      {/* Hero Banner with Aceternity UI Spotlight */}
      <section className="dark-section relative overflow-hidden bg-[#1E1813] text-[#FAF6F0]">
        <Spotlight
          className="-top-40 left-0 md:-top-20 md:left-60"
          fill="#E8B968"
        />
        <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-12 md:py-24">
          <div className="space-y-6 md:col-span-7">
            <Badge variant="brass" className="gap-1.5 px-4 py-1.5 text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Handcrafted Lighting &amp; Decor
            </Badge>

            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#FAF6F0] sm:text-5xl lg:text-6xl">
              Warm artisan light for lived-in spaces.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#D8CEC0] sm:text-lg">
              Thoughtfully crafted wall lamps, sculptural table lamps, and
              heritage accents from Parashar Handicrafts — browse our live
              catalog and order directly on WhatsApp Business.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button asChild size="lg">
                <Link href="/catalog">
                  Explore Catalog
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-[#5B4B3C] bg-[#2B221B] text-[#FAF6F0] hover:bg-[#3A2E25] hover:text-white"
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4 text-[#E8B968]" />
                  Order on WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {spotlightProduct && (
            <div className="md:col-span-5">
              <Link
                href={`/product/${spotlightProduct.slug}`}
                className="group block overflow-hidden rounded-3xl border border-[#3E3126] bg-[#2B221B] p-4 shadow-2xl transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-[#1E1813]">
                  <img
                    src={
                      spotlightProduct.images?.[0]?.src || "/logo-mark.svg"
                    }
                    alt={
                      spotlightProduct.images?.[0]?.alt ||
                      spotlightProduct.name
                    }
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-4 px-1">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#E8B968]">
                      Featured Piece
                    </p>
                    <p className="font-display text-2xl font-semibold text-[#FAF6F0]">
                      {spotlightProduct.name}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#9A3B1E] px-4 py-1.5 text-sm font-semibold text-white">
                    {formatMinorPrice(
                      spotlightProduct.prices?.price || "0",
                      spotlightProduct.prices?.currency_minor_unit ?? 2,
                      spotlightProduct.prices?.currency_symbol || "₹"
                    )}
                  </span>
                </div>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Featured Craft Pillars (Aceternity BentoGrid) */}
      <section className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6">
        <BentoGrid>
          <BentoGridItem
            title="Handcrafted Lighting"
            description="Wall lamps and table lamps finished by artisans for soft evening warmth and enduring texture."
            icon={
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-surface)] text-[var(--color-primary)]">
                <LampDesk className="h-5 w-5" />
              </div>
            }
          />
          <BentoGridItem
            title="Instant WhatsApp Ordering"
            description="Build your cart with saved quantities across visits, then send your exact order list in one tap."
            icon={
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-surface)] text-[#1E6B47]">
                <MessageCircle className="h-5 w-5" />
              </div>
            }
          />
          <BentoGridItem
            title="Stories & Styling Notes"
            description="Read behind-the-scenes craft notes, material guides, and interior lighting ideas from our journal."
            icon={
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-surface)] text-[var(--color-primary)]">
                <BookOpen className="h-5 w-5" />
              </div>
            }
          />
        </BentoGrid>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
              Curated Catalog
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
              Featured Handicrafts
            </h2>
          </div>
          <Button asChild variant="outline">
            <Link href="/catalog">
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {featuredProducts.length === 0 ? (
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center">
            <p className="font-display text-2xl font-semibold">
              Catalog items are on the way
            </p>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Publish products in WooCommerce to showcase them here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Blog Preview */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/70">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
                From the Studio
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
                Craft Journal
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/blog">
                All Articles
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {posts.length === 0 ? (
            <p className="text-sm text-[var(--color-muted)]">
              New stories coming soon.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {posts.map((post) => (
                <Card key={post.id} className="flex flex-col overflow-hidden">
                  {post.featuredImage && (
                    <Link
                      href={`/blog/${post.slug}`}
                      className="block aspect-[16/10] overflow-hidden bg-[var(--color-surface)]"
                    >
                      <img
                        src={post.featuredImage}
                        alt={post.featuredAlt}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </Link>
                  )}
                  <CardHeader>
                    <p className="text-xs font-medium text-[var(--color-muted)]">
                      {new Date(post.date).toLocaleDateString("en-IN", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                    <CardTitle className="text-2xl">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="hover:text-[var(--color-primary)]"
                      >
                        {post.title}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="line-clamp-3 text-sm leading-relaxed text-[var(--color-muted)]">
                      {post.excerpt}
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:underline"
                    >
                      Read story
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
