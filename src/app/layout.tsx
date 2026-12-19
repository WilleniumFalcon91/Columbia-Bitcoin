import type { Metadata } from "next";
import Script from "next/script";
import { Inter, JetBrains_Mono, Source_Serif_4, Monoton, Space_Grotesk } from "next/font/google";
import "./globals.css";
import AnalyticsProvider from "@/components/AnalyticsProvider";
import PageTransition from "@/components/PageTransition";
import { serializeJsonLd } from "@/lib/jsonLd";
import { SITE_URL, CONTACT_EMAIL } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const sourceSerif4 = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const monoton = Monoton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-groovy",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Columbia, SC Bitcoin Meetup | Monthly Bitcoin Community",
    template: "%s | Columbia, SC Bitcoin",
  },
  description:
    "Free monthly Bitcoin meetup in Columbia, South Carolina. Join Bitcoiners in the Midlands to learn, discuss, and connect. Every month at Savage Craft Ale Works in West Columbia, SC.",
  keywords: [
    "Bitcoin meetup Columbia SC",
    "Bitcoin Columbia South Carolina",
    "Bitcoin Midlands SC",
    "West Columbia Bitcoin",
    "Bitcoin education South Carolina",
    "Bitcoin community Columbia",
    "free Bitcoin meetup",
    "South Carolina Bitcoin",
  ],
  openGraph: {
    title: "Columbia, SC Bitcoin Meetup",
    description:
      "Free monthly Bitcoin meetup in Columbia, South Carolina. Join Bitcoiners in the Midlands to learn, discuss, and connect.",
    type: "website",
    url: "/",
    siteName: "Columbia, SC Bitcoin",
    images: [{ url: `/api/og?title=${encodeURIComponent("Columbia, SC Bitcoin Meetup")}`, width: 1200, height: 630, alt: "Columbia, SC Bitcoin Meetup" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@ColumbiaBitcoin",
    creator: "@ColumbiaBitcoin",
    title: "Columbia, SC Bitcoin Meetup",
    description:
      "Free monthly Bitcoin meetup in Columbia, South Carolina. Join Bitcoiners in the Midlands to learn, discuss, and connect.",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Columbia Bitcoin",
  url: siteUrl,
  description:
    "Free monthly Bitcoin meetup in Columbia, South Carolina. Education, community, and open discussion about Bitcoin.",
  email: CONTACT_EMAIL,
  sameAs: ["https://x.com/ColumbiaBitcoin"],
  location: {
    "@type": "Place",
    name: "Savage Craft Ale Works",
    address: {
      "@type": "PostalAddress",
      addressLocality: "West Columbia",
      addressRegion: "SC",
      addressCountry: "US",
    },
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Columbia, SC Bitcoin Meetup",
  description:
    "Free monthly Bitcoin meetup in Columbia, South Carolina. Join Bitcoiners in the Midlands to learn, discuss, and connect.",
  url: siteUrl,
  email: CONTACT_EMAIL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "West Columbia",
    addressRegion: "SC",
    addressCountry: "US",
  },
  sameAs: ["https://x.com/ColumbiaBitcoin"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} ${sourceSerif4.variable} ${monoton.variable} ${spaceGrotesk.variable}`}>
      <head>
        <link rel="dns-prefetch" href="https://img.youtube.com" />
        <link rel="preconnect" href="https://img.youtube.com" crossOrigin="" />
      </head>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(localBusinessSchema) }}
        />
        <PageTransition>{children}</PageTransition>
        <AnalyticsProvider />
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-QMS4S6LNFL"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-QMS4S6LNFL');
          `}
        </Script>
      </body>
    </html>
  );
}
