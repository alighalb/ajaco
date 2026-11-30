import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { seo } from "@/content/site";
import { siteUrl } from "@/lib/env";
import "./globals.css";

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-arabic",
});

const ogImage = { url: `${siteUrl}/images/og.jpg`, width: 1200, height: 630, alt: seo.ogImageAlt };

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  alternates: { canonical: `${siteUrl}/` },
  openGraph: {
    type: "website",
    locale: "ar_IQ",
    url: `${siteUrl}/`,
    siteName: seo.siteName,
    title: seo.title,
    description: seo.description,
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [ogImage] },
};

export const viewport: Viewport = {
  themeColor: "#027050",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={arabic.variable} data-scroll-behavior="smooth">
      <body className="font-sans">{children}</body>
    </html>
  );
}
