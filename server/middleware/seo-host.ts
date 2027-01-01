/**
 * Host rules for search:
 * - www.openinglab.co.uk is the only indexable host (no X-Robots-Tag).
 * - Every other host, including *.vercel.app and opening-lab-xi, gets
 *   X-Robots-Tag: noindex, nofollow.
 * - Apex GET/HEAD redirects to www. POST stays put so a webhook pointed at
 *   the apex is not turned into a GET.
 * - /robots.txt and /sitemap.xml are served here as well as from public/,
 *   so a client-rendered fallback cannot replace them with the app shell.
 */
import { ROBOTS_TXT, SITEMAP_XML } from "../../src/generated/seo-snapshot";
import { apexRedirectUrl, hostnameFromHeader, robotsHeaderForHost } from "../../src/lib/seo-host";

interface SeoHostEvent {
  url: URL;
  req: { method?: string; headers: Headers };
}

function requestHost(event: SeoHostEvent): string {
  return hostnameFromHeader(
    event.req.headers.get("x-forwarded-host") ??
      event.req.headers.get("host") ??
      event.url.host,
  );
}

function textResponse(body: string, contentType: string, robots: string | null): Response {
  const headers = new Headers({
    "content-type": contentType,
    "cache-control": "public, max-age=3600",
  });
  if (robots) headers.set("X-Robots-Tag", robots);
  return new Response(body, { status: 200, headers });
}

export default async function seoHostMiddleware(
  event: SeoHostEvent,
  next: () => unknown | Promise<unknown>,
): Promise<unknown> {
  const method = (event.req.method ?? "GET").toUpperCase();
  const host = requestHost(event);
  const path = event.url.pathname;
  const robots = robotsHeaderForHost(host);

  if (method === "GET" || method === "HEAD") {
    const target = apexRedirectUrl(host, path + event.url.search);
    if (target) {
      return new Response(null, {
        status: 301,
        headers: { Location: target },
      });
    }
    if (path === "/robots.txt") {
      return textResponse(ROBOTS_TXT, "text/plain; charset=utf-8", robots);
    }
    if (path === "/sitemap.xml") {
      return textResponse(SITEMAP_XML, "application/xml; charset=utf-8", robots);
    }
  }

  const result = await next();
  if (!robots || !(result instanceof Response)) return result;
  if (result.headers.has("x-robots-tag")) return result;
  const headers = new Headers(result.headers);
  headers.set("X-Robots-Tag", robots);
  return new Response(result.body, {
    status: result.status,
    statusText: result.statusText,
    headers,
  });
}
