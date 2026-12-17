import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tesfay Stucco Inc | Calgary stucco contractor",
    template: "%s",
  },
  description:
    "Commercial and residential stucco in Calgary. Built for Alberta weather, finished to last.",
  keywords: [
    "Calgary stucco contractor",
    "commercial stucco Calgary",
    "residential stucco Calgary",
    "stucco repair Calgary",
    "EIFS Calgary",
    "acrylic stucco finish",
    "Tesfay Stucco",
  ],
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    title: "Tesfay Stucco Inc | Calgary stucco contractor",
    description:
      "Commercial and residential stucco in Calgary. Built for Alberta weather, finished to last.",
    siteName: "Tesfay Stucco Inc",
    images: [
      {
        url: "/images/hero-twilight.jpg",
        width: 1024,
        height: 576,
        alt: "Commercial and residential stucco finish in Calgary",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tesfay Stucco Inc | Calgary stucco contractor",
    description:
      "Commercial and residential stucco in Calgary. Built for Alberta weather, finished to last.",
    images: ["/images/hero-twilight.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Tesfay Stucco Inc",
  description:
    "Commercial and residential stucco contractor serving Calgary and surrounding Alberta communities.",
  image: "/images/hero-twilight.jpg",
  logo: "/images/logo.png",
  areaServed: ["Calgary", "Airdrie", "Cochrane", "Okotoks", "Chestermere"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Calgary",
    addressRegion: "AB",
    addressCountry: "CA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;800&display=swap"
        />
        <link
          rel="preload"
          as="image"
          href="/images/hero-twilight.jpg"
        />
        <link
          rel="preload"
          as="image"
          href="/images/stucco-bg.jpg"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(LOCAL_BUSINESS_JSON_LD),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
