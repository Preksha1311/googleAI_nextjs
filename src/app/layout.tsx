import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BoardDrawer } from "@/components/BoardDrawer";

export const metadata: Metadata = {
  title: {
    default: "Parashar Lighting — Architectural & Bespoke Lighting",
    template: "%s | Parashar Lighting",
  },
  description:
    "Explore handcrafted chandeliers, wall lamps, table lamps, and architectural lighting collections from Parashar Lighting.",
  icons: {
    icon: "/logo-mark.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[var(--color-base)] text-[var(--color-text)] antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <BoardDrawer />
      </body>
    </html>
  );
}
