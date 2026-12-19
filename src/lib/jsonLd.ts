import type { LumaEvent } from "@/lib/luma";
import { SITE_URL } from "@/lib/site";

// JSON.stringify does not escape "<", so a "</script>" inside any string value
// would close the tag early. Escaping "<" as \u003c keeps the JSON identical.
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

// Returns null once the event has ended, so search engines are never told
// a past meetup is still scheduled.
export function buildEventJsonLd(event: LumaEvent): object | null {
  if (event.isPast) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.description,
    url: event.url,
    startDate: event.startDateISO,
    endDate: event.endDateISO,
    location: {
      "@type": "Place",
      name: event.locationName,
      address: {
        "@type": "PostalAddress",
        streetAddress: "430 Center St",
        addressLocality: "West Columbia",
        addressRegion: "SC",
        postalCode: "29169",
        addressCountry: "US",
      },
    },
    organizer: {
      "@type": "Organization",
      name: "Columbia, SC Bitcoin",
      url: SITE_URL,
    },
    image: `${SITE_URL}/api/og?title=${encodeURIComponent(event.title)}`,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: event.url,
    },
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    isAccessibleForFree: true,
  };
}
