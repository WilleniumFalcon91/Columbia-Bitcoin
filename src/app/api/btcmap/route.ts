import { NextResponse } from "next/server";
import { SITE_ORIGIN, SITE_URL } from "@/lib/site";

// Cache this route for 1 hour — merchant data changes slowly.
export const revalidate = 3600;

const API_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "X-Content-Type-Options": "nosniff",
  "Access-Control-Allow-Origin": SITE_ORIGIN,
  "Access-Control-Allow-Methods": "GET",
  "Cross-Origin-Resource-Policy": "same-origin",
} as const;

// Greater Columbia, SC
const BOUNDS = {
  minLat: 33.82,
  maxLat: 34.25,
  minLon: -81.45,
  maxLon: -80.70,
};

// BTCMap's curated index of OpenStreetMap merchants that accept bitcoin.
// The search is radius-based, so we ask for a circle covering BOUNDS and then
// trim to the box. (The public Overpass mirrors this used before proved
// unreliable: they return HTTP 200 with an HTML error page when down.)
const SEARCH_CENTER = { lat: 34.035, lon: -81.075 };
const SEARCH_RADIUS_KM = 45;
const BTCMAP_SEARCH_URL =
  `https://api.btcmap.org/v4/places/search/?lat=${SEARCH_CENTER.lat}&lon=${SEARCH_CENTER.lon}&radius_km=${SEARCH_RADIUS_KM}`;

type BtcMapPlace = {
  id: number;
  lat: number;
  lon: number;
  name?: string;
  icon?: string;
  address?: string;
  phone?: string;
  website?: string;
  opening_hours?: string;
  osm_id?: string;
};

// Same shape the map and directory components already consume.
type OverpassElement = {
  type: "node" | "way" | "relation";
  id: string;
  lat: number;
  lon: number;
  tags: Record<string, string>;
};

// BTCMap returns a Material icon name per place; map the common ones back to
// the OSM tags the components use for categories.
const ICON_TAGS: Record<string, [string, string]> = {
  restaurant:          ["amenity", "restaurant"],
  lunch_dining:        ["amenity", "restaurant"],
  local_pizza:         ["amenity", "restaurant"],
  ramen_dining:        ["amenity", "restaurant"],
  local_cafe:          ["amenity", "cafe"],
  coffee:              ["amenity", "cafe"],
  local_bar:           ["amenity", "bar"],
  sports_bar:          ["amenity", "bar"],
  icecream:            ["amenity", "ice_cream"],
  local_atm:           ["amenity", "atm"],
  bakery_dining:       ["shop", "bakery"],
  storefront:          ["shop", "yes"],
  shopping_cart:       ["shop", "supermarket"],
  local_grocery_store: ["shop", "supermarket"],
  content_cut:         ["shop", "hairdresser"],
  car_repair:          ["shop", "car_repair"],
  smartphone:          ["shop", "mobile_phone"],
  diamond:             ["shop", "jewelry"],
  local_florist:       ["shop", "florist"],
  menu_book:           ["shop", "books"],
  hotel:               ["tourism", "hotel"],
  fitness_center:      ["leisure", "fitness_centre"],
};

function isBtcMapPlace(value: unknown): value is BtcMapPlace {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v.id === "number" && typeof v.lat === "number" && typeof v.lon === "number";
}

function inBounds(p: BtcMapPlace): boolean {
  return p.lat >= BOUNDS.minLat && p.lat <= BOUNDS.maxLat && p.lon >= BOUNDS.minLon && p.lon <= BOUNDS.maxLon;
}

function toElement(p: BtcMapPlace): OverpassElement {
  const tags: Record<string, string> = {};
  if (p.name) tags.name = p.name;
  // BTCMap gives one address string; the components print addr:street as-is.
  if (p.address) tags["addr:street"] = p.address;
  if (p.phone) tags.phone = p.phone;
  if (p.website) tags.website = p.website;
  if (p.opening_hours) tags.opening_hours = p.opening_hours;
  const mapped = p.icon ? ICON_TAGS[p.icon] : undefined;
  if (mapped) tags[mapped[0]] = mapped[1];

  return { type: "node", id: p.osm_id ?? `btcmap:${p.id}`, lat: p.lat, lon: p.lon, tags };
}

export async function GET() {
  try {
    const res = await fetch(BTCMAP_SEARCH_URL, {
      headers: { Accept: "application/json", "User-Agent": `ColumbiaBitcoin/1.0 (${SITE_URL})` },
      signal: AbortSignal.timeout(25_000),
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const json: unknown = await res.json();
    if (!Array.isArray(json)) throw new Error("Malformed BTCMap response");

    const elements = json.filter(isBtcMapPlace).filter(inBounds).map(toElement);

    return NextResponse.json({ elements }, {
      headers: {
        ...API_HEADERS,
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (err) {
    console.warn("[btcmap] fetch failed:", err);
    return NextResponse.json(
      { error: "Failed to fetch merchant data" },
      { status: 503, headers: API_HEADERS },
    );
  }
}
