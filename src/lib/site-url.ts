const DEFAULT_SITE_URL = "https://aamakyatechnologies.com";

/**
 * Returns a validated, normalized site base URL with no trailing slash.
 * Falls back to the production domain if NEXT_PUBLIC_SITE_URL is unset or invalid.
 */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return DEFAULT_SITE_URL;

  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return DEFAULT_SITE_URL;
    }
    return parsed.origin + parsed.pathname.replace(/\/+$/, "");
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export function getSiteOrigin(): string {
  return new URL(getSiteUrl()).origin;
}
