// Canonical site URL — the single source for metadata, sitemap, robots, JSON-LD and CORS.
// The apex domain redirects to www, so www is the canonical host.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.columbiabitcoin.com")
  .trim()
  .replace(/\/+$/, "");

// Origin only (scheme + host) — what Access-Control-Allow-Origin expects.
export const SITE_ORIGIN = new URL(SITE_URL).origin;

export const CONTACT_EMAIL = "btcwrestle2001@protonmail.com";
