export type LumaEvent = {
  title: string;
  date: string;           // e.g. "Saturday, April 26, 2026" — human-readable display
  startDateISO: string;   // ISO 8601 — used in JSON-LD for Google Event rich results
  endDateISO: string;     // ISO 8601
  time: string;           // e.g. "3:00 PM – 5:00 PM EDT"
  locationName: string;
  address: string;
  description: string;
  url: string;
  isPast: boolean;        // true once the event has ended — pages hide the date and Event JSON-LD
};

const DEFAULT_DURATION_MS = 2 * 60 * 60 * 1000;

// Real event details — used as fallback when API key is absent or fetch fails
export const FALLBACK_EVENT: LumaEvent = {
  title: "Columbia, SC Bitcoin Meetup",
  date: "Saturday, December 19, 2026",
  startDateISO: "2026-12-19T15:00:00-05:00",
  endDateISO: "2026-12-19T17:00:00-05:00",
  time: "3:00 PM – 5:00 PM EST",
  locationName: "Savage Craft Ale Works",
  address: "430 Center St, West Columbia, SC 29169",
  description:
    "A casual monthly meetup focused on Bitcoin as a store of value, medium of exchange, and the separation of money and state. We meet on the rooftop. Come build community, grow a circular economy, and make safe peer-to-peer trades.",
  url: "https://luma.com/a2bmp8rf",
  isPast: false,
};

const LUMA_EVENT_SLUG = "a2bmp8rf";

function formatLumaDate(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "America/New_York",
  });
}

function formatLumaTime(startIso: string, endIso: string): string {
  const opts: Intl.DateTimeFormatOptions = {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/New_York",
    timeZoneName: "short",
  };
  const start = new Date(startIso).toLocaleTimeString("en-US", opts);
  const end = new Date(endIso).toLocaleTimeString("en-US", opts);
  // Only show timezone once, on the end time
  return `${start.replace(/ [A-Z]+$/, "")} – ${end}`;
}

// Applied to API results and the fallback alike: once the event has ended,
// replace the date so the site never advertises a past meetup as upcoming.
function markIfPast(event: LumaEvent): LumaEvent {
  if (new Date(event.endDateISO) < new Date()) {
    return {
      ...event,
      date: "Next event — check back soon",
      time: "Check our Signal group for details",
      isPast: true,
    };
  }
  return event;
}

// Luma sometimes returns a bare slug instead of a full URL.
function toEventUrl(url: string | undefined): string {
  if (!url) return FALLBACK_EVENT.url;
  return /^https?:\/\//.test(url) ? url : `https://luma.com/${url.replace(/^\/+/, "")}`;
}

function getStaleAwareFallback(): LumaEvent {
  return markIfPast(FALLBACK_EVENT);
}

export async function fetchLumaEvent(): Promise<LumaEvent> {
  const apiKey = process.env.LUMA_API_KEY;
  if (!apiKey) {
    return getStaleAwareFallback();
  }

  try {
    const res = await fetch(
      `https://api.lu.ma/public/v1/event/get?event_slug=${LUMA_EVENT_SLUG}`,
      {
        headers: { "x-luma-api-key": apiKey },
        next: { revalidate: 3600 }, // refresh every hour
      }
    );

    if (!res.ok) {
      console.warn(`[luma] API returned ${res.status} — using fallback`);
      return getStaleAwareFallback();
    }

    type LumaGeoAddress = {
      address?: string;
      city?: string;
      region?: string;
      postal_code?: string;
      place_id?: string;
      name?: string;
    };
    type LumaApiEvent = {
      name?: string;
      start_at?: string;
      end_at?: string;
      description?: string;
      url?: string;
      geo_address_json?: LumaGeoAddress;
    };
    type LumaApiResponse = { event?: LumaApiEvent };

    const json = await res.json() as LumaApiResponse;
    const ev = json?.event;

    if (!ev) return getStaleAwareFallback();

    const geo = ev.geo_address_json ?? {};
    const addressParts = [
      geo.address,
      geo.city,
      geo.region,
      geo.postal_code,
    ].filter(Boolean);

    const startDateISO = ev.start_at ?? FALLBACK_EVENT.startDateISO;
    const endDateISO =
      ev.end_at ??
      (ev.start_at
        ? new Date(new Date(ev.start_at).getTime() + DEFAULT_DURATION_MS).toISOString()
        : FALLBACK_EVENT.endDateISO);

    return markIfPast({
      title: ev.name ?? FALLBACK_EVENT.title,
      date: ev.start_at ? formatLumaDate(ev.start_at) : FALLBACK_EVENT.date,
      startDateISO,
      endDateISO,
      time:
        ev.start_at && ev.end_at
          ? formatLumaTime(ev.start_at, ev.end_at)
          : FALLBACK_EVENT.time,
      locationName: ev.geo_address_json?.place_id
        ? (geo.name ?? FALLBACK_EVENT.locationName)
        : FALLBACK_EVENT.locationName,
      address:
        addressParts.length > 0
          ? addressParts.join(", ")
          : FALLBACK_EVENT.address,
      description: ev.description ?? FALLBACK_EVENT.description,
      url: toEventUrl(ev.url),
      isPast: false,
    });
  } catch (err) {
    console.warn("[luma] fetch failed — using fallback:", err);
    return getStaleAwareFallback();
  }
}
