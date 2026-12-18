import type { Metadata, Viewport } from "next";
import "./globals.css";
import { getHeaderMenuData } from "@/lib/header-data";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BoardDrawer } from "@/components/BoardDrawer";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#141517" },
    { media: "(prefers-color-scheme: light)", color: "#F3F4F6" },
  ],
};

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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerMenuData = await getHeaderMenuData();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-background text-foreground antialiased">
        <ThemeProvider>
          <SiteHeader menuData={headerMenuData} />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <BoardDrawer />
          <FloatingWhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
