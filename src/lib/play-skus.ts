/**
 * Google Play one-time product IDs for Path B (packs + Buy all).
 *
 * Package: uk.co.openinglab
 * Play Console product IDs may only use [a-z0-9._] — no hyphens.
 * Catalog pack ids use hyphens (`qgd-black`), so the on-sale SKU is
 * `pack_` + packId with `-` → `_` (`pack_qgd_black`).
 *
 * Official Console SKUs:
 *   pack_<id> for 33 paid visible packs + pack_caro_kann_black
 *   buy_all_packs  →  applyPurchase({ kind: "buy_all" })
 *
 * No Lab+ / no lab_plus_yearly / no subscriptions.
 * Do not invent pack titles. Ids match VISIBLE_PACK_IDS, plus the older
 * ruy-white coming-soon stub (not a visible catalog card).
 * french-black, ruy-lopez-white, and sicilian-black are on sale with the
 * other live packs. Product ids: pack_french_black, pack_ruy_lopez_white,
 * pack_sicilian_black.
 */

export const PLAY_SKU_BUY_ALL = "buy_all_packs";
export const PLAY_SKU_PACK_PREFIX = "pack_";

/**
 * Packs the Play app in users' hands can launch (1.0.10, versionCode 11).
 * That binary's live-sale list is only these six. The Android source lists
 * the other live packs for the next binary, which is not shipped. Inside
 * the current WebView, any other pack stays on Buy all or
 * "not on sale in the store yet". Do not call buyPack for them.
 */
export const PLAY_CURRENT_APP_LIVE_SALE_PACK_IDS = [
  "scotch",
  "opening-traps",
  "caro-kann-black",
  "london",
  "qg-white",
] as const;

/**
 * Packs that Play app 1.0.11+ (versionCode 12+) can sell singly.
 * Italian Game for White is now free and is never offered for sale, though
 * pack_italian_white stays in PLAY_PATH_B_PACK_IDS so past buyers restore cleanly.
 */
export const PLAY_1011_LIVE_SALE_PACK_IDS = [
  "scotch",
  "opening-traps",
  "caro-kann-black",
  "london",
  "qg-white",
  "french-black",
  "ruy-lopez-white",
  "sicilian-black",
  "qgd-black",
  "slav-defence",
  "nimzo-indian-black",
  "kings-indian-black",
] as const;

/**
 * Version-aware Play single-pack sale check.
 * - Play app versionCode >= 12 (1.0.11+): all 12 locked packs can be bought singly.
 * - Play app 1.0.10 (unknown / < 12): keeps the 5 paid singles from the original 6.
 * - Italian Game for White is free and never sold.
 */
function readCurrentPlayVersionCode(): number | null {
  if (typeof window === "undefined") return null;
  try {
    const bridge = (
      window as Window & {
        OpeningLabPlay?: { getVersionCode?: () => number };
      }
    ).OpeningLabPlay;
    const fromBridge = bridge?.getVersionCode?.();
    if (typeof fromBridge === "number" && Number.isInteger(fromBridge) && fromBridge > 0) {
      return fromBridge;
    }
  } catch {
    /* ignore */
  }
  const ua = window.navigator?.userAgent ?? "";
  const plusMatch = ua.match(/OpeningLabPlay\/[0-9]+\.[0-9]+(?:\.[0-9]+)?\+([0-9]+)/);
  if (plusMatch) {
    const code = Number(plusMatch[1]);
    return Number.isInteger(code) && code > 0 ? code : null;
  }
  const codeMatch = ua.match(/OpeningLabPlayCode\/([0-9]+)/);
  if (codeMatch) {
    const code = Number(codeMatch[1]);
    return Number.isInteger(code) && code > 0 ? code : null;
  }
  const semverMatch = ua.match(/OpeningLabPlay\/([0-9]+)\.([0-9]+)\.([0-9]+)/);
  if (semverMatch) {
    const major = Number(semverMatch[1]);
    const minor = Number(semverMatch[2]);
    const patch = Number(semverMatch[3]);
    if (major > 1 || (major === 1 && minor > 0) || (major === 1 && minor === 0 && patch >= 11)) {
      return 12;
    }
  }
  return null;
}

export function currentPlayAppSellsPack(
  packId: string,
  versionCode?: number | null,
): boolean {
  if (packId === "italian-white") return false;
  const vc = versionCode !== undefined ? versionCode : readCurrentPlayVersionCode();
  if (vc !== null && vc >= 12) {
    return (PLAY_1011_LIVE_SALE_PACK_IDS as readonly string[]).includes(packId);
  }
  return (PLAY_CURRENT_APP_LIVE_SALE_PACK_IDS as readonly string[]).includes(packId);
}

/**
 * 33 paid visible packs + caro-kann-black (Caro rest is
 * pack_caro_kann_black) + opening-traps (pack_opening_traps).
 * In-app list price is £1.99 for every paid drill pack (including
 * pack_scotch and pack_london). Play Console prices are not stored here.
 * Set each live SKU to £1.99: pack_scotch, pack_london,
 * pack_opening_traps, pack_caro_kann_black, pack_italian_white,
 * and pack_qg_white.
 * Set the Play Console price for pack_opening_traps to £1.99.
 * The product id stays pack_opening_traps.
 * Set the Play Console price for pack_italian_white to £1.99.
 * The product id stays pack_italian_white. Do not create it from this repo.
 * Set the Play Console price for pack_qg_white to £1.99.
 * The product id stays pack_qg_white. Do not create it from this repo.
 */
export const PLAY_PATH_B_PACK_IDS = [
  "caro-kann-black",
  "qgd-black",
  "slav-defence",
  "london-black",
  "d4-sidelines-black",
  "anti-sicilian-black",
  "nimzo-larsen-white",
  "italian-white",
  "ruy-white",
  "french-white",
  "alapin-white",
  "english-black",
  "kg-black",
  "scandinavian-white",
  "pirc-150-white",
  "dutch-fianchetto-white",
  "caro-advance-panov-white",
  "evans-black",
  "englund-white",
  "budapest-white",
  "bdg-black",
  "qg-white",
  "opening-traps",
  "scotch",
  "london",
  "english-white",
  "catalan-white",
  "nimzo-indian-black",
  "grunfeld-black",
  "petroff-black",
  "berlin-black",
  "kings-indian-black",
  "old-indian-black",
  "stafford-black",
  "ponziani-white",
  "alekhine-black",
  "french-black",
  "ruy-lopez-white",
  "sicilian-black",
] as const;

export type PlayProduct =
  | { kind: "buy_all"; productId: string }
  | { kind: "pack"; productId: string; packId: string };

/** Play product ID for a catalog pack id (`qgd-black` → `pack_qgd_black`). */
export function playSkuForPackId(packId: string): string {
  return `${PLAY_SKU_PACK_PREFIX}${packId.replace(/-/g, "_")}`;
}

/**
 * Catalog pack id from a `pack_*` SKU.
 * strip `pack_`, underscores → hyphens. If `knownPackIds` is given, only a
 * matching catalog id is returned (hyphenated first, then the raw suffix).
 */
export function packIdFromPlaySku(
  productId: string,
  knownPackIds?: ReadonlySet<string>,
): string | null {
  if (!productId.startsWith(PLAY_SKU_PACK_PREFIX)) return null;
  const suffix = productId.slice(PLAY_SKU_PACK_PREFIX.length);
  if (!suffix) return null;
  const hyphenated = suffix.replace(/_/g, "-");
  const candidates = hyphenated === suffix ? [suffix] : [hyphenated, suffix];
  if (!knownPackIds) return candidates[0] ?? null;
  return candidates.find((id) => knownPackIds.has(id)) ?? null;
}

/** Classify a Play productId. Pack catalog membership is the caller's job. */
export function resolvePlayProduct(productId: string): PlayProduct | null {
  const sku = productId.trim();
  if (!sku) return null;
  if (sku === PLAY_SKU_BUY_ALL) return { kind: "buy_all", productId: sku };
  if (!sku.startsWith(PLAY_SKU_PACK_PREFIX)) return null;
  const packId = packIdFromPlaySku(sku);
  if (!packId) return null;
  return { kind: "pack", productId: sku, packId };
}

/** Unique Play SKU → pack id for the given catalog ids. */
export function playPackSkuMap(
  packIds: readonly string[],
): Readonly<Record<string, string>> {
  const out: Record<string, string> = {};
  for (const id of packIds) {
    if (!id) continue;
    out[id] = playSkuForPackId(id);
  }
  return out;
}
