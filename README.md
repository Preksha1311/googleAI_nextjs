# Parashar Handicrafts — Headless Storefront

Day-1 MVP storefront built with **Next.js (App Router, TypeScript, Tailwind CSS)**, **shadcn/ui**, **Aceternity UI**, and **Zustand** (`localStorage` cart), backed by headless **WordPress + WooCommerce** at `/cms`.

## Features
- **Live WooCommerce Store API (`wc/store/v1`)** for catalog, categories, stock status, and `/product/[slug]` detail pages
- **Live WordPress REST API (`wp/v2`)** for studio journal posts (`/blog` & `/blog/[slug]`)
- **Persisted Zustand Cart + Slide-out Drawer** (`shadcn/ui` Sheet)
- **WhatsApp Business Order Handoff** using `NEXT_PUBLIC_WHATSAPP_NUMBER` (ready to switch to `/cms/?add-to-cart-bulk=` hosted WooCommerce + Razorpay checkout whenever needed)

## Environment Variables
```env
NEXT_PUBLIC_SITE_URL=https://marvelous-darkorchid-hippopotamus-97.hostingersite.com
NEXT_PUBLIC_CMS_URL=https://marvelous-darkorchid-hippopotamus-97.hostingersite.com/cms
NEXT_PUBLIC_WHATSAPP_NUMBER=919610844446
```

## Local Development
```bash
npm install
npm run dev
```
