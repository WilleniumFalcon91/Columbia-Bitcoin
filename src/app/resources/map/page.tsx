import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ResourcesBreadcrumb from "@/components/ResourcesBreadcrumb";
import RelatedPages from "@/components/RelatedPages";
import { LazyBitcoinMap } from "@/components/LazyMaps";


export const metadata: Metadata = {
  title: "Bitcoin Map — Columbia, SC",
  description:
    "Find local businesses in Columbia, SC that accept Bitcoin. Community-sourced merchant data powered by BTCMap.org and OpenStreetMap.",
  alternates: { canonical: "/resources/map" },
  twitter: { card: "summary_large_image", title: "Bitcoin Map — Columbia, SC | Columbia, SC Bitcoin", description: "Find local businesses in Columbia, SC that accept Bitcoin — community-sourced merchant data." },
  openGraph: {
    title: "Bitcoin Map | Columbia, SC Bitcoin",
    description:
      "Find local businesses in Columbia, SC that accept Bitcoin — community-sourced merchant data.",
    url: "/resources/map",
    images: [{ url: `/api/og?title=${encodeURIComponent("Bitcoin Map | Columbia, SC Bitcoin")}`, width: 1200, height: 630, alt: "Bitcoin Map | Columbia, SC Bitcoin" }],
  },
};

export default function MapPage() {
  return (
    <main>
      <Navbar />
      <ResourcesBreadcrumb />

        <section className="py-12 sm:py-16 lg:py-24 bg-background">
          <div className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="kicker mb-4">
                Spend Bitcoin Locally
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 tracking-tight">
                Bitcoin Map
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Find businesses near Columbia, SC that accept Bitcoin. Data
                sourced from{" "}
                <a
                  href="https://btcmap.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  BTCMap.org
                </a>{" "}
                — a community-maintained directory of Bitcoin-accepting merchants
                worldwide.
              </p>
            </div>

            <LazyBitcoinMap />
          </div>
        </section>

      <RelatedPages current="/resources/map" />
      <Footer />
    </main>
  );
}
