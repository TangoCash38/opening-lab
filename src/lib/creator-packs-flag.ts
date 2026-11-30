/**
 * Creator packs are public on the website.
 * Home and menu links stay on, and /creator-packs opens, unless
 * `VITE_CREATOR_PACKS` is `0` or `false`. That switch hides the links and the pages.
 * Admin review stays on `CREATOR_PACKS_ADMIN_EMAILS`.
 */

export type CreatorPacksGateInput = {
  /** `VITE_CREATOR_PACKS`. `0` or `false` hides links and pages. Anything else leaves them on. */
  flag: string | undefined;
};

function flagHidesCreatorPacks(flag: string | undefined): boolean {
  const value = flag?.trim();
  return value === "0" || value === "false";
}

/** Links from Home and the menu. On unless the flag explicitly hides creator packs. */
export function creatorPacksPreviewDecision(input: CreatorPacksGateInput): boolean {
  return !flagHidesCreatorPacks(input.flag);
}

export function creatorPacksPreviewEnabled(): boolean {
  const flag = import.meta.env.VITE_CREATOR_PACKS;
  return creatorPacksPreviewDecision({
    flag: typeof flag === "string" ? flag : undefined,
  });
}

/** Direct /creator-packs URLs. On unless VITE_CREATOR_PACKS is explicitly off. */
export function creatorPacksRoutesEnabled(flag: string | undefined): boolean {
  return !flagHidesCreatorPacks(flag);
}

export function creatorPacksRoutesOpen(): boolean {
  const flag = import.meta.env.VITE_CREATOR_PACKS;
  return creatorPacksRoutesEnabled(typeof flag === "string" ? flag : undefined);
}
