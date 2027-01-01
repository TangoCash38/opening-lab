import { PACKS, type OpeningLine, type Pack } from "@/data/packs";
import { packPrice } from "@/data/pricing";
import {
  FREE_SAMPLE_LINE_IDS,
  LIVE_PACK_IDS,
  VISIBLE_PACK_IDS,
  isPackComingSoon,
  isPackVisible,
} from "@/lib/catalog";
import { CANONICAL_ORIGIN } from "@/lib/seo-host";

export const HOME_TITLE = "Opening Lab: learn chess openings move by move";
export const HOME_DESCRIPTION =
  "Learn chess openings move by move. Practice with a hint, then test yourself from memory. Drill packs, Square Memory, and Position Recall.";

export const OG_IMAGE = `${CANONICAL_ORIGIN}/og.jpg`;
export const LOGO_URL = `${CANONICAL_ORIGIN}/brand/opening-lab-logo.png`;
export const SUPPORT_EMAIL = "support@openinglab.co.uk";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=uk.co.openinglab";

export const SITEMAP_PATH = "/sitemap.xml";
export const SITEMAP_URL = `${CANONICAL_ORIGIN}${SITEMAP_PATH}`;

/**
 * Stable public URLs. Hidden packs (still in packs.ts, not in the visible
 * catalog) are omitted. Scotch is /openings/scotch-gambit, not the pack id.
 */
export const OPENING_SLUGS: Record<string, string> = {
  "caro-kann-black": "caro-kann",
  "qgd-black": "queens-gambit-declined",
  "slav-defence": "slav-defence",
  "london-black": "fight-the-london",
  "d4-sidelines-black": "d4-sidelines",
  "anti-sicilian-black": "anti-sicilian",
  "nimzo-larsen-white": "nimzo-larsen",
  "italian-white": "italian-game",
  "french-white": "french-defence-for-white",
  "alapin-white": "alapin",
  "english-black": "symmetrical-english",
  "kg-black": "kings-gambit",
  "scandinavian-white": "scandinavian-defence",
  "pirc-150-white": "pirc-modern-150-attack",
  "dutch-fianchetto-white": "dutch-defence",
  "caro-advance-panov-white": "caro-kann-advance",
  "evans-black": "evans-gambit",
  "englund-white": "englund-gambit",
  "budapest-white": "budapest-gambit",
  "bdg-black": "blackmar-diemer-gambit",
  "qg-white": "queens-gambit",
  "opening-traps": "opening-traps",
  scotch: "scotch-gambit",
  london: "london-system",
  "english-white": "english-opening",
  "catalan-white": "catalan-opening",
  "nimzo-indian-black": "nimzo-indian",
  "grunfeld-black": "grunfeld",
  "petroff-black": "petroff-defence",
  "berlin-black": "berlin-defence",
  "kings-indian-black": "kings-indian",
  "old-indian-black": "old-indian",
  "stafford-black": "stafford-gambit",
  "ponziani-white": "ponziani-opening",
  "alekhine-black": "alekhine-defence",
  "french-black": "french-defence",
  "ruy-lopez-white": "ruy-lopez",
  "sicilian-black": "sicilian-defence",
};

const STATIC_INDEXABLE = [
  "/",
  "/openings",
  "/square-memory",
  "/grandmaster-vision",
  "/privacy",
  "/terms",
] as const;

export type OpeningAccess =
  | { kind: "coming-soon" }
  | { kind: "free" }
  | { kind: "paid"; price: string; firstLineFree: boolean };

export type OpeningLinePage = {
  id: string;
  name: string;
  moves: string;
  note: string | null;
};

export type OpeningPage = {
  packId: string;
  slug: string;
  path: string;
  canonical: string;
  displayName: string;
  title: string;
  description: string;
  side: Pack["side"];
  eco: string;
  lineCount: number;
  startingMoves: string;
  learn: string | null;
  access: OpeningAccess;
  accessLabel: string;
  accessSentence: string;
  trainerHref: string;
  ctaLabel: string;
  lines: OpeningLinePage[];
};

export type DocumentHead = {
  title: string;
  description: string;
  canonical: string | null;
  robots: string | null;
  indexable: boolean;
  jsonLd: Record<string, unknown>[];
};

/** Replace em dashes so published copy does not use them. */
export function tidyCopy(text: string): string {
  return text
    .replace(/\u2014/g, ", ")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/[ \t]+,/g, ",")
    .replace(/,\s*,/g, ", ")
    .replace(/[ \t]+\.(?!\.)/g, ".")
    .trim();
}

export function formatPlies(plies: readonly string[]): string {
  const parts: string[] = [];
  for (let i = 0; i < plies.length; i++) {
    const san = plies[i];
    if (!san) continue;
    if (i % 2 === 0) parts.push(`${i / 2 + 1}.${san}`);
    else parts.push(san);
  }
  return parts.join(" ");
}

export function sharedPlies(lines: readonly { plies: readonly string[] }[]): string[] {
  if (lines.length === 0) return [];
  const first = lines[0]?.plies ?? [];
  let n = first.length;
  for (const line of lines.slice(1)) {
    let i = 0;
    while (i < n && line.plies[i] === first[i]) i += 1;
    n = i;
  }
  return first.slice(0, n);
}

export function canonicalUrl(path: string): string {
  if (path === "/" || path === "") return `${CANONICAL_ORIGIN}/`;
  const clean = (path.startsWith("/") ? path : `/${path}`).replace(/\/+$/, "");
  return `${CANONICAL_ORIGIN}${clean}`;
}

export function pathnameFromMatches(matches: readonly { pathname: string }[]): string {
  const raw = matches[matches.length - 1]?.pathname ?? "/";
  if (!raw) return "/";
  if (raw.length > 1 && raw.endsWith("/")) return raw.slice(0, -1);
  return raw;
}

function displayName(pack: Pack): string {
  return pack.name.replace(/\s*\((White|Black|Mixed)\)\s*$/i, "").trim();
}

function lineNote(line: OpeningLine): string | null {
  const raw = line.idea?.trim() || line.explain?.trim() || line.drill?.teach?.trim() || "";
  if (!raw) return null;
  if (/5\s*book/i.test(raw)) return null;
  const tidy = tidyCopy(raw);
  return tidy || null;
}

function learnText(pack: Pack): string | null {
  const about = pack.about?.split(/\n\s*\n/)[0]?.trim() ?? "";
  if (about && !/5\s*book/i.test(about)) return tidyCopy(about);
  const blurb = tidyCopy(pack.blurb ?? "");
  if (!blurb) return null;
  if (/^\d+\s+lines from Opening Lab\.?$/i.test(blurb)) return null;
  if (/5\s*book/i.test(blurb)) return null;
  return blurb;
}

export function openingAccess(pack: Pack): OpeningAccess {
  if (isPackComingSoon(pack.id)) return { kind: "coming-soon" };
  const price = packPrice(pack);
  const firstLineFree = (FREE_SAMPLE_LINE_IDS[pack.id]?.length ?? 0) > 0;
  if (!price) return { kind: "free" };
  return { kind: "paid", price, firstLineFree };
}

export function accessLabel(access: OpeningAccess): string {
  if (access.kind === "coming-soon") return "Coming soon";
  if (access.kind === "free") return "Free";
  return access.price;
}

export function accessSentence(access: OpeningAccess): string {
  if (access.kind === "coming-soon") {
    return "Coming soon. This pack is not open in the trainer yet.";
  }
  if (access.kind === "free") return "Free.";
  if (access.firstLineFree) {
    return `The first line is free to try. The pack is ${access.price}.`;
  }
  return `The pack is ${access.price}.`;
}

function clipMeta(text: string, max = 160): string {
  const clean = tidyCopy(text).replace(/\s+/g, " ");
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const sp = cut.lastIndexOf(" ");
  const base = (sp > 80 ? cut.slice(0, sp) : cut).replace(/[.,;:\s]+$/, "");
  return `${base}.`;
}

function openingDescription(page: {
  displayName: string;
  lineCount: number;
  startingMoves: string;
  access: OpeningAccess;
}): string {
  const lines = page.lineCount === 1 ? "1 line" : `${page.lineCount} lines`;
  let text = `${page.displayName}. ${lines}`;
  if (page.startingMoves) text += `, from ${page.startingMoves}`;
  text += `. ${accessSentence(page.access)}`;
  return clipMeta(text);
}

function toOpeningPage(pack: Pack, slug: string): OpeningPage {
  const name = displayName(pack);
  const access = openingAccess(pack);
  const path = `/openings/${slug}`;
  const startingMoves = formatPlies(sharedPlies(pack.lines));
  const page: OpeningPage = {
    packId: pack.id,
    slug,
    path,
    canonical: canonicalUrl(path),
    displayName: name,
    title: `${name} | Opening Lab`,
    description: "",
    side: pack.side,
    eco: pack.eco,
    lineCount: pack.lines.length,
    startingMoves,
    learn: learnText(pack),
    access,
    accessLabel: accessLabel(access),
    accessSentence: accessSentence(access),
    trainerHref:
      access.kind === "coming-soon" ? "/" : `/?pack=${encodeURIComponent(pack.id)}`,
    ctaLabel: access.kind === "coming-soon" ? "See openings you can train" : "Train this opening",
    lines: pack.lines.map((line) => ({
      id: line.id,
      name: tidyCopy(line.name),
      moves: formatPlies(line.plies),
      note: lineNote(line),
    })),
  };
  page.description = openingDescription(page);
  return page;
}

function orderedPackIds(): string[] {
  const live = (LIVE_PACK_IDS as readonly string[]).filter(
    (id) => isPackVisible(id) && OPENING_SLUGS[id],
  );
  const soon = (VISIBLE_PACK_IDS as readonly string[]).filter(
    (id) => isPackComingSoon(id) && OPENING_SLUGS[id] && !live.includes(id),
  );
  return [...live, ...soon];
}

let pagesCache: OpeningPage[] | null = null;

export function openingPages(): OpeningPage[] {
  if (pagesCache) return pagesCache;
  const byId = new Map(PACKS.map((pack) => [pack.id, pack]));
  const pages: OpeningPage[] = [];
  for (const id of orderedPackIds()) {
    const pack = byId.get(id);
    const slug = OPENING_SLUGS[id];
    if (!pack || !slug || pack.lines.length === 0) continue;
    pages.push(toOpeningPage(pack, slug));
  }
  pagesCache = pages;
  return pages;
}

export function openingPageBySlug(slug: string): OpeningPage | null {
  return openingPages().find((page) => page.slug === slug) ?? null;
}

export function indexablePaths(): string[] {
  return [...STATIC_INDEXABLE.slice(0, 2), ...openingPages().map((page) => page.path), ...STATIC_INDEXABLE.slice(2)];
}

export function isIndexablePath(path: string): boolean {
  return indexablePaths().includes(path);
}

const STATIC_COPY: Record<string, { title: string; description: string }> = {
  "/": { title: HOME_TITLE, description: HOME_DESCRIPTION },
  "/openings": {
    title: "Chess openings | Opening Lab",
    description:
      "Opening Lab drill packs, with the starting moves, the number of lines, and whether each pack is open or coming soon.",
  },
  "/square-memory": {
    title: "Square Memory | Opening Lab",
    description:
      "Square Memory is a free Opening Lab exercise. Watch a sequence of squares, then tap them back in order.",
  },
  "/grandmaster-vision": {
    title: "Position Recall | Opening Lab",
    description:
      "Position Recall is a free Opening Lab exercise. Study a chess position, then rebuild it from the piece tray.",
  },
  "/privacy": {
    title: "Privacy policy | Opening Lab",
    description:
      "How Opening Lab handles your account, pack unlocks, and the small amount of data the trainer keeps.",
  },
  "/terms": {
    title: "Terms of use | Opening Lab",
    description:
      "Terms of use for Opening Lab, the chess opening trainer, including packs, purchases, and the Android app.",
  },
  "/login": {
    title: "Account | Opening Lab",
    description: "Sign in to Opening Lab so pack unlocks can follow your account.",
  },
  "/reset-password": {
    title: "Reset password | Opening Lab",
    description: "Choose a new password for your Opening Lab account.",
  },
  "/delete-account": {
    title: "Delete account | Opening Lab",
    description: "Delete your Opening Lab account and the unlocks stored on it.",
  },
  "/lessons": {
    title: "Chess opening lessons | Opening Lab",
    description: "Scotch Gambit lessons are parked and not on sale.",
  },
};

function siteGraph(): Record<string, unknown> {
  const orgId = `${CANONICAL_ORIGIN}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: "Opening Lab",
        url: `${CANONICAL_ORIGIN}/`,
        logo: LOGO_URL,
        email: SUPPORT_EMAIL,
        sameAs: [PLAY_STORE_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${CANONICAL_ORIGIN}/#website`,
        name: "Opening Lab",
        url: `${CANONICAL_ORIGIN}/`,
        publisher: { "@id": orgId },
      },
      {
        "@type": ["SoftwareApplication", "MobileApplication"],
        name: "Opening Lab",
        operatingSystem: "Android",
        applicationCategory: "EducationalApplication",
        url: PLAY_STORE_URL,
        publisher: { "@id": orgId },
      },
    ],
  };
}

function pageGraph(path: string, title: string, description: string): Record<string, unknown> | null {
  if (path === "/openings") {
    return {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Chess openings",
      numberOfItems: openingPages().length,
      itemListElement: openingPages().map((page, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: page.displayName,
        url: page.canonical,
      })),
    };
  }
  const opening = path.startsWith("/openings/")
    ? openingPageBySlug(path.slice("/openings/".length))
    : null;
  if (opening) {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          name: opening.title,
          url: opening.canonical,
          description: opening.description,
          isPartOf: { "@id": `${CANONICAL_ORIGIN}/#website` },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Opening Lab", item: `${CANONICAL_ORIGIN}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Chess openings",
              item: `${CANONICAL_ORIGIN}/openings`,
            },
            { "@type": "ListItem", position: 3, name: opening.displayName, item: opening.canonical },
          ],
        },
      ],
    };
  }
  if (!isIndexablePath(path)) return null;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    url: canonicalUrl(path),
    description,
    isPartOf: { "@id": `${CANONICAL_ORIGIN}/#website` },
  };
}

function copyForPath(pathname: string): { title: string; description: string } {
  if (STATIC_COPY[pathname]) return STATIC_COPY[pathname];
  if (pathname.startsWith("/lessons")) return STATIC_COPY["/lessons"]!;
  if (pathname.startsWith("/creator-packs")) {
    return {
      title: "Creator learning packs | Opening Lab",
      description:
        "Creator learning packs on Opening Lab. Approved packs can be browsed and bought. The programme is in a test period.",
    };
  }
  return { title: "Opening Lab", description: HOME_DESCRIPTION };
}

export function documentHead(pathname: string): DocumentHead {
  const opening = pathname.startsWith("/openings/")
    ? openingPageBySlug(pathname.slice("/openings/".length))
    : null;
  const staticCopy = copyForPath(pathname);
  const title = opening?.title ?? staticCopy.title;
  const description = opening?.description ?? staticCopy.description;
  const indexable = isIndexablePath(pathname);
  const jsonLd = [siteGraph()];
  const extra = pageGraph(pathname, title, description);
  if (extra) jsonLd.push(extra);
  return {
    title,
    description,
    canonical: indexable ? canonicalUrl(pathname) : null,
    robots: indexable ? null : "noindex, nofollow",
    indexable,
    jsonLd,
  };
}

export function renderRobotsTxt(): string {
  return [
    "User-agent: *",
    "Allow: /",
    "",
    "Disallow: /api/",
    "Disallow: /login",
    "Disallow: /reset-password",
    "Disallow: /delete-account",
    "Disallow: /creator-packs/admin",
    "Disallow: /creator-packs/editor",
    "Disallow: /creator-packs/dashboard",
    "Disallow: /creator-packs/become",
    "Disallow: /creator-packs/agreement",
    "",
    `Sitemap: ${SITEMAP_URL}`,
    "",
  ].join("\n");
}

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderSitemapXml(lastmodFor: (path: string) => string): string {
  const urls = indexablePaths()
    .map((path) => {
      const lastmod = lastmodFor(path);
      return [
        "  <url>",
        `    <loc>${xmlEscape(canonicalUrl(path))}</loc>`,
        `    <lastmod>${xmlEscape(lastmod)}</lastmod>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    "</urlset>",
    "",
  ].join("\n");
}
