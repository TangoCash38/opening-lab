import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { renderToString } from "react-dom/server";
import { createElement } from "react";
import { lastmodForPath } from "./seo-lastmod.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const vite = await createServer({
  configFile: false,
  root,
  logLevel: "error",
  appType: "custom",
  server: { middlewareMode: true },
  resolve: { alias: { "@": join(root, "src") } },
});

const seo = await vite.ssrLoadModule("/src/lib/seo.ts");
const host = await vite.ssrLoadModule("/src/lib/seo-host.ts");
const doc = await vite.ssrLoadModule("/src/components/opening-lab/opening-doc.tsx");

test.after(async () => {
  await vite.close();
});

const BANNED = /5 book \+ 5 punish|5 book lines|\u2014|stockfish|centipawn/i;

function assertClean(text, label) {
  assert.equal(BANNED.test(text), false, `${label} has banned copy: ${text}`);
}

test("production host is not noindexed; other hosts are", () => {
  assert.equal(host.robotsHeaderForHost("www.openinglab.co.uk"), null);
  assert.equal(host.robotsHeaderForHost("WWW.OPENINGLAB.CO.UK"), null);
  assert.equal(host.hostnameFromHeader("www.openinglab.co.uk:443"), "www.openinglab.co.uk");
  assert.equal(host.robotsHeaderForHost(host.hostnameFromHeader("www.openinglab.co.uk:443")), null);
  assert.equal(host.robotsHeaderForHost(host.hostnameFromHeader("www.openinglab.co.uk.")), null);
  assert.equal(
    host.robotsHeaderForHost("opening-lab-xi.vercel.app"),
    "noindex, nofollow",
  );
  assert.equal(
    host.robotsHeaderForHost("opening-lab-git-seo-team.vercel.app"),
    "noindex, nofollow",
  );
  assert.equal(host.robotsHeaderForHost("openinglab.co.uk"), "noindex, nofollow");
  assert.equal(host.robotsHeaderForHost("localhost"), "noindex, nofollow");
  assert.equal(host.robotsHeaderForHost(""), "noindex, nofollow");
  assert.equal(
    host.apexRedirectUrl("openinglab.co.uk", "/openings/scotch-gambit?pack=1"),
    "https://www.openinglab.co.uk/openings/scotch-gambit?pack=1",
  );
  assert.equal(host.apexRedirectUrl("www.openinglab.co.uk", "/"), null);
});

test("vercel.json noindexes only vercel.app hosts and redirects the apex", () => {
  const config = JSON.parse(readFileSync(join(root, "vercel.json"), "utf8"));
  const noindex = config.headers.find((rule) =>
    rule.headers?.some((header) => header.key === "X-Robots-Tag"),
  );
  assert.ok(noindex);
  assert.deepEqual(noindex.has, [{ type: "host", value: { suf: ".vercel.app" } }]);
  assert.equal(noindex.headers[0].value, "noindex, nofollow");
  assert.equal(
    config.headers.some(
      (rule) => !rule.has && rule.headers?.some((header) => header.key === "X-Robots-Tag"),
    ),
    false,
  );
  assert.ok(
    config.redirects.some(
      (rule) =>
        rule.destination === "https://www.openinglab.co.uk/:path*" &&
        rule.has?.[0]?.value === "openinglab.co.uk",
    ),
  );
});

test("robots allows the site, blocks private routes, and points at the sitemap", () => {
  const robots = seo.renderRobotsTxt();
  assert.match(robots, /^User-agent: \*\nAllow: \/\n/);
  assert.match(robots, /Disallow: \/api\//);
  assert.match(robots, /Disallow: \/login/);
  assert.match(robots, /Disallow: \/reset-password/);
  assert.match(robots, /Disallow: \/delete-account/);
  assert.match(robots, /Disallow: \/creator-packs\/admin/);
  assert.match(robots, /Disallow: \/creator-packs\/editor/);
  assert.match(robots, /Disallow: \/creator-packs\/dashboard/);
  assert.doesNotMatch(robots, /Disallow: \/openings/);
  assert.match(robots, /Sitemap: https:\/\/www\.openinglab\.co\.uk\/sitemap\.xml/);
  assert.equal(readFileSync(join(root, "public/robots.txt"), "utf8"), robots);
});

test("sitemap lists real opening urls and skips private and parked routes", () => {
  const xml = seo.renderSitemapXml((path) => lastmodForPath(root, path));
  assert.match(xml, /<loc>https:\/\/www\.openinglab\.co\.uk\/<\/loc>/);
  assert.match(xml, /<loc>https:\/\/www\.openinglab\.co\.uk\/openings<\/loc>/);
  assert.match(xml, /<loc>https:\/\/www\.openinglab\.co\.uk\/openings\/scotch-gambit<\/loc>/);
  assert.match(xml, /<loc>https:\/\/www\.openinglab\.co\.uk\/privacy<\/loc>/);
  assert.match(xml, /<loc>https:\/\/www\.openinglab\.co\.uk\/square-memory<\/loc>/);
  assert.match(xml, /<loc>https:\/\/www\.openinglab\.co\.uk\/grandmaster-vision<\/loc>/);
  assert.doesNotMatch(xml, /\/login</);
  assert.doesNotMatch(xml, /\/api\//);
  assert.doesNotMatch(xml, /\/lessons/);
  assert.doesNotMatch(xml, /\/creator-packs/);
  assert.doesNotMatch(xml, /\/openings\/italian</);
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.equal(locs.length, seo.indexablePaths().length);
  assert.equal(new Set(locs).size, locs.length);
  for (const lastmod of xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)) {
    assert.match(lastmod[1], /^\d{4}-\d{2}-\d{2}$/);
  }
  assert.equal(readFileSync(join(root, "public/sitemap.xml"), "utf8"), xml);
});

test("every visible pack has one indexable page and hidden packs stay out", () => {
  const pages = seo.openingPages();
  const slugs = pages.map((page) => page.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  assert.equal(pages.length, seo.VISIBLE_PACK_IDS?.length ?? pages.length);
  const catalog = readFileSync(join(root, "src/lib/catalog.ts"), "utf8");
  const visible = catalog.match(/VISIBLE_PACK_IDS = \[([^\]]+)\]/)[1];
  const ids = [...visible.matchAll(/"([^"]+)"/g)].map((match) => match[1]);
  assert.equal(pages.length, ids.length);
  assert.deepEqual(
    pages.map((page) => page.packId).sort(),
    [...ids].sort(),
  );
  assert.equal(seo.openingPageBySlug("scotch-gambit")?.packId, "scotch");
  assert.equal(seo.openingPageBySlug("not-a-pack"), null);
});

test("homepage and opening copy is canonical, unique, and free of hype", () => {
  const home = seo.documentHead("/");
  assert.equal(home.title, "Opening Lab: learn chess openings move by move");
  assert.equal(home.canonical, "https://www.openinglab.co.uk/");
  assert.equal(home.robots, null);
  assert.equal(home.indexable, true);
  assertClean(home.title, "home title");
  assertClean(home.description, "home description");
  assert.doesNotMatch(home.description, /^Opening Lab also has/);

  const index = seo.documentHead("/openings");
  assert.equal(index.canonical, "https://www.openinglab.co.uk/openings");
  assert.equal(index.robots, null);

  const titles = new Set();
  for (const page of seo.openingPages()) {
    const head = seo.documentHead(page.path);
    assert.equal(head.title, page.title);
    assert.equal(head.canonical, `https://www.openinglab.co.uk${page.path}`);
    assert.equal(head.robots, null);
    assertClean(head.title, page.path);
    assertClean(head.description, page.path);
    assert.ok(head.description.length <= 160, head.description);
    titles.add(head.title);
  }
  assert.equal(titles.size, seo.openingPages().length);

  const login = seo.documentHead("/login");
  assert.equal(login.canonical, null);
  assert.equal(login.robots, "noindex, nofollow");
  const editor = seo.documentHead("/creator-packs/editor");
  assert.equal(editor.robots, "noindex, nofollow");
  assert.equal(seo.documentHead("/lessons").robots, "noindex, nofollow");
});

test("JSON-LD names the organisation, site, and Play app without invented ratings", () => {
  const home = seo.documentHead("/");
  const raw = JSON.stringify(home.jsonLd);
  const graph = home.jsonLd[0]["@graph"];
  const types = graph.map((node) => node["@type"]);
  assert.ok(types.includes("Organization"));
  assert.ok(types.includes("WebSite"));
  assert.ok(
    types.some(
      (type) =>
        Array.isArray(type) &&
        type.includes("SoftwareApplication") &&
        type.includes("MobileApplication"),
    ),
  );
  const org = graph.find((node) => node["@type"] === "Organization");
  assert.equal(org.name, "Opening Lab");
  assert.equal(org.url, "https://www.openinglab.co.uk/");
  assert.equal(org.logo, "https://www.openinglab.co.uk/brand/opening-lab-logo.png");
  assert.equal(org.email, "support@openinglab.co.uk");
  assert.deepEqual(org.sameAs, [
    "https://play.google.com/store/apps/details?id=uk.co.openinglab",
  ]);
  assert.doesNotMatch(raw, /aggregateRating|ratingValue|reviewCount|"offers"|"price"/);
  JSON.parse(raw);

  const scotch = seo.documentHead("/openings/scotch-gambit");
  const pageGraph = scotch.jsonLd[1]["@graph"];
  assert.equal(pageGraph[0]["@type"], "WebPage");
  assert.equal(pageGraph[0].url, "https://www.openinglab.co.uk/openings/scotch-gambit");
  assert.equal(pageGraph[1]["@type"], "BreadcrumbList");
});

test("opening HTML includes the opening, the moves, the lines, access, and a trainer link", () => {
  const scotch = seo.openingPageBySlug("scotch-gambit");
  const html = renderToString(createElement(doc.OpeningArticle, { page: scotch }));
  assert.match(html, /<h1>Scotch Gambit<\/h1>/);
  assert.match(html, /data-opening-moves[^>]*>1\.e4 e5 2\.Nf3 Nc6 3\.d4/);
  assert.match(html, /10 lines/);
  assert.match(html, /The pack is £1\.99\./);
  assert.doesNotMatch(html, /first line is free/i);
  assert.match(html, /href="\/\?pack=scotch"/);
  assert.match(html, />Train this opening</);
  assert.match(html, /What you learn|Practice the book moves with a hint/);
  assert.doesNotMatch(html, /\/api\/checkout|buyPack|stripe/i);
  assertClean(html, "scotch html");

  const soon = seo.openingPages().find((page) => page.access.kind === "coming-soon");
  assert.ok(soon);
  const soonHtml = renderToString(createElement(doc.OpeningArticle, { page: soon }));
  assert.match(soonHtml, /Coming soon/);
  assert.match(soonHtml, new RegExp(`>${soon.displayName}<`));
  assert.match(soonHtml, /href="\/"/);
  assert.doesNotMatch(soonHtml, /£/);
  assertClean(soonHtml, soon.slug);

  const indexHtml = renderToString(
    createElement(doc.OpeningsIndex, { pages: seo.openingPages() }),
  );
  assert.match(indexHtml, /href="\/openings\/scotch-gambit"/);
  assert.match(indexHtml, /Open now/);
  assert.match(indexHtml, /Coming soon/);
  assert.match(readFileSync(join(root, "src/components/opening-lab/home-intro.tsx"), "utf8"), /data-landing-openings/);
  assert.match(readFileSync(join(root, "src/components/opening-lab/legal-footer.tsx"), "utf8"), /to="\/openings"/);
});
