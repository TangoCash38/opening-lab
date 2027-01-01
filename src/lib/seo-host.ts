/** Public site. Canonical links always use this host. */
export const CANONICAL_ORIGIN = "https://www.openinglab.co.uk";
export const PRODUCTION_HOST = "www.openinglab.co.uk";
export const APEX_HOST = "openinglab.co.uk";

/**
 * Hostname the visitor used. Prefer the forwarded host, drop a port and a
 * trailing dot, and ignore anything after the first comma.
 */
export function hostnameFromHeader(value: string | null | undefined): string {
  const first = String(value ?? "")
    .split(",")[0]
    ?.trim()
    .toLowerCase() ?? "";
  return first.replace(/:\d+$/, "").replace(/\.$/, "");
}

export function isProductionHost(host: string): boolean {
  return host.trim().toLowerCase().replace(/\.$/, "") === PRODUCTION_HOST;
}

/**
 * Duplicate hosts (Vercel previews, opening-lab-xi, apex if it is not
 * redirected) must not be indexed. www.openinglab.co.uk returns null so the
 * response stays indexable.
 */
export function robotsHeaderForHost(host: string): string | null {
  if (isProductionHost(host)) return null;
  return "noindex, nofollow";
}

/** GET/HEAD on the apex domain. Null for every other host. */
export function apexRedirectUrl(host: string, pathAndQuery: string): string | null {
  if (host !== APEX_HOST) return null;
  const path = pathAndQuery.startsWith("/") ? pathAndQuery : `/${pathAndQuery}`;
  return `${CANONICAL_ORIGIN}${path}`;
}
