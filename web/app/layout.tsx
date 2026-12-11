import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { AskWise } from "@/components/AskWise";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { SiteChrome } from "@/components/SiteChrome";
import { businessSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";
import "./site.css";
import "./extra.css";
import "./demos.css";

const display = Archivo({ subsets: ["latin"], weight: ["500", "600", "700", "900"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Wise AI: we build it inside your business", template: "%s | Wise AI" },
  description: SITE.description,
  applicationName: SITE.name,
  icons: { icon: [{ url: "/favicon-32.png", sizes: "32x32" }, { url: "/favicon.png", sizes: "512x512" }], apple: "/favicon.png" },
  openGraph: { siteName: SITE.name, locale: "en_AU", type: "website", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Wise AI" }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0A0E11", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* Reveal-on-scroll only hides content once we know scripts run. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Suspense fallback={null}>
          <SiteChrome />
        </Suspense>
        <main id="main">{children}</main>
        <Footer />
        <AskWise />
        <JsonLd data={businessSchema()} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
