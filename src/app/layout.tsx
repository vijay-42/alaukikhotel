import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { hotelSchema } from "@/lib/schema";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MobileBar } from "@/components/mobile-bar";
import { RevealObserver } from "@/components/reveal-observer";
import { JsonLd } from "@/components/json-ld";
import { IntroCurtain, introScript } from "@/components/intro-curtain";
import { SmoothScroll } from "@/components/smooth-scroll";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Alaukik Hotel Shirdi | Premium Stay 200 m from Sai Baba Temple",
    template: "%s | Alaukik Hotel Shirdi",
  },
  description: site.description,
  applicationName: site.legalName,
  keywords: [
    "hotel near Sai Baba temple Shirdi",
    "hotels in Shirdi",
    "best hotel in Shirdi",
    "family hotel Shirdi",
    "pure veg hotel Shirdi",
    "Alaukik Hotel",
  ],
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  formatDetection: { telephone: true, address: true, email: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.legalName,
    url: "/",
    title: "Alaukik Hotel Shirdi | Premium Stay 200 m from Sai Baba Temple",
    description: site.description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Alaukik Hotel, Shirdi" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#141311",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${bodoni.variable} ${hanken.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS as running (for reveal animations) and decides whether to play the opening curtain */}
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="min-h-svh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-5 focus:py-3 focus:text-paper"
        >
          Skip to content
        </a>
        <IntroCurtain />
        <Header />
        {/* Page content slides up off the footer, which waits underneath (desktop) */}
        <div className="relative z-10 bg-paper shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)]">
          <main id="main">{children}</main>
        </div>
        <Footer />
        <MobileBar />
        <RevealObserver />
        <SmoothScroll />
        <JsonLd data={hotelSchema()} />
      </body>
    </html>
  );
}
