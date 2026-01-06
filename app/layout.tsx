import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header, Footer, BottomNav } from "@/components/layout";
import { CartProvider } from "@/lib/cart-context";

export const metadata: Metadata = {
  title: "Cascara | Coffee Shop Artisanal à Aix-en-Provence",
  description: "Coffee shop artisanal proposant cafés de spécialité, thés, pâtisseries maison et partenaires locaux. Click & Collect disponible.",
  keywords: ["café", "coffee shop", "Aix-en-Provence", "café de spécialité", "click and collect"],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Cascara",
  },
  openGraph: {
    title: "Cascara | Coffee Shop Artisanal",
    description: "Café de spécialité et partenaires locaux à Aix-en-Provence",
    type: "website",
    locale: "fr_FR",
    siteName: "Cascara Coffee Shop",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cascara | Coffee Shop Artisanal",
    description: "Café de spécialité et partenaires locaux à Aix-en-Provence",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#004D3C",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F2F2F7]">
        <CartProvider>
          <Header />
          <main className="flex-1 pb-[90px] lg:pb-0">
            {children}
          </main>
          <Footer />
          <BottomNav />
        </CartProvider>
      </body>
    </html>
  );
}
