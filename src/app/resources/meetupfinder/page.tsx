import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ResourcesBreadcrumb from "@/components/ResourcesBreadcrumb";
import RelatedPages from "@/components/RelatedPages";
import { LazyMeetupMap } from "@/components/LazyMaps";


export const metadata: Metadata = {
  title: "Bitcoin Meetup Finder — Worldwide",
  description:
    "Find Bitcoin meetup communities around the world. Community data from BTCMap.org.",
  alternates: { canonical: "/resources/meetupfinder" },
  twitter: { card: "summary_large_image", title: "Bitcoin Meetup Finder — Worldwide | Columbia, SC Bitcoin", description: "Find Bitcoin meetup communities around the world — community data from BTCMap.org." },
  openGraph: {
    title: "Bitcoin Meetup Finder | Columbia, SC Bitcoin",
    description:
      "Find Bitcoin meetup communities around the world — community data from BTCMap.org.",
    url: "/resources/meetupfinder",
    images: [{ url: `/api/og?title=${encodeURIComponent("Bitcoin Meetup Finder | Columbia, SC Bitcoin")}`, width: 1200, height: 630, alt: "Bitcoin Meetup Finder | Columbia, SC Bitcoin" }],
  },
};

export default function MeetupsPage() {
  return (
    <main>
      <Navbar />
      <ResourcesBreadcrumb />

        <section className="py-12 sm:py-16 lg:py-24 bg-background">
          <div className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="kicker mb-4">
                Find Your Community
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 tracking-tight">
                Bitcoin Meetups
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Find a Bitcoin community near you. Data sourced from{" "}
                <a
                  href="https://btcmap.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  BTCMap.org
                </a>{" "}
                — a community-maintained directory of Bitcoin communities worldwide.
              </p>
            </div>

            <LazyMeetupMap />
          </div>
        </section>

      <RelatedPages current="/resources/meetupfinder" />
      <Footer />
    </main>
  );
}
