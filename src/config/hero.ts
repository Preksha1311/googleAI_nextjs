/**
 * Optional Manual Editorial Hero Slides for Parashar Lighting.
 *
 * Leave `heroSlides` empty (`[]`) to automatically showcase up to 5 featured
 * WooCommerce products (falling back to published products with valid images).
 *
 * Populate `heroSlides` below anytime to override the homepage hero slider
 * with curated editorial photography:
 *
 * export const heroSlides: HeroSlide[] = [
 *   {
 *     image: "/images/hero/palace-chandelier.jpg",
 *     alt: "Double-height brass and crystal chandelier in Jaipur lobby",
 *     eyebrow: "Bespoke Commission",
 *     title: "Grand Palace Chandelier",
 *     href: "/products?tag=chandelier",
 *     ctaLabel: "View Spec",
 *   },
 * ];
 */

export interface HeroSlide {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  href: string;
  ctaLabel: string;
}

export const heroSlides: HeroSlide[] = [];
