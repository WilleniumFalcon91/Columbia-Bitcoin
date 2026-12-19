import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EventSection from "@/components/EventSection";
import AboutSection from "@/components/AboutSection";
import PodcastMentionsSection from "@/components/PodcastMentionsSection";
import ContactSection from "@/components/ContactSection";
import DonateSection from "@/components/DonateSection";
import HomeResourcesSection from "@/components/HomeResourcesSection";
import CommunityPathSection from "@/components/CommunityPathSection";
import CircularEconomySection from "@/components/CircularEconomySection";
import Footer from "@/components/Footer";
import { fetchLumaEvent } from "@/lib/luma";
import { buildEventJsonLd, serializeJsonLd } from "@/lib/jsonLd";

// Revalidate this page at most every hour so event details stay fresh.
// Remove this line (or set to 0) to always fetch on every request.
export const revalidate = 3600;

export default async function Home() {
  const event = await fetchLumaEvent();

  const jsonLd = buildEventJsonLd(event);

  return (
    <main>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
      )}
      <Navbar />
      <Hero event={event} />
      <EventSection event={event} />
      <AboutSection />
      <PodcastMentionsSection />
      <CommunityPathSection />
      <HomeResourcesSection />
      <CircularEconomySection />
      <ContactSection />
      <DonateSection />
      <Footer />
    </main>
  );
}
