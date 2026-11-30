/**
 * Buyer consent before a paid creator learning pack unlocks.
 * Bump the version when the sentence changes. Each website sale stores the
 * version, the sentence, and the time the buyer ticked the box.
 */
export const CREATOR_PACK_COOLING_OFF_VERSION = "2026-11-30";

export const CREATOR_PACK_COOLING_OFF_WORDING =
  "I want access straight away and I understand I lose my 14-day right to cancel once the learning pack is unlocked.";

export function coolingOffRecord(
  metadata: { [key: string]: string } | null | undefined,
): { version: string; wording: string; acceptedAt: string } | null {
  const version = metadata?.coolingOffVersion?.trim() ?? "";
  const wording = metadata?.coolingOffWording?.trim() ?? "";
  const acceptedAt = metadata?.coolingOffAcceptedAt?.trim() ?? "";
  if (!version || !wording || !acceptedAt) return null;
  if (version.length > 40 || wording.length > 500) return null;
  const time = Date.parse(acceptedAt);
  if (!Number.isFinite(time)) return null;
  return { version, wording, acceptedAt: new Date(time).toISOString() };
}

/** On-screen purchase confirmation. Creator learning packs do not send a purchase email. */
export function creatorPackPurchaseConfirmation(wording: string | null | undefined): string {
  const base = "Payment received. This learning pack is unlocked.";
  const text = wording?.trim();
  if (!text) return base;
  return `${base} Before you paid, you confirmed: ${text}`;
}
