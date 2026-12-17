import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import Script from "next/script";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/layout/providers";
import { Text } from "@/components/layout/locale";
import { CompareOverlay } from "@/components/compare/overlay";
import { description, homeTitle, shouldIndex, siteName, siteUrl } from "@/lib/site";
import { InteriorChrome } from "@/components/layout/interior-chrome";
import "./globals.css";
import "./motion-theme.css";
import "./reference-home.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: homeTitle, template: "%s · Cari Aja Dulu" },
  description,
  robots: { index: shouldIndex, follow: shouldIndex },
  icons: { icon: "/branding/motion-mark.webp", apple: "/branding/apple-icon.png" },
  openGraph: { type: "website", siteName, locale: "id_ID", description, images: ["/images/hero-editorial.webp"] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#171329", interactiveWidget: "resizes-content" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" data-theme="dark" className={GeistSans.variable} suppressHydrationWarning>
      <body>
        <Script src="/theme-init.js" strategy="beforeInteractive" />
        <a className="skip-link" href="#main-content"><Text copy={["Lewati ke konten", "Skip to content"]} /></a>
        <Providers>
          <CompareOverlay>
            <InteriorChrome><Header /></InteriorChrome>
            <main id="main-content" tabIndex={-1}>{children}</main>
            <InteriorChrome><Footer /></InteriorChrome>
          </CompareOverlay>
        </Providers>
      </body>
    </html>
  );
}
