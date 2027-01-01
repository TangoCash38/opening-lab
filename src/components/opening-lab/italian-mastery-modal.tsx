import { HomeOverlayBar } from "@/components/opening-lab/home-button";
import { useState } from "react";
import { Check } from "lucide-react";
import type { Pack } from "@/data/packs";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { fetchPaymentsEnabled, savePendingCheckout, startCheckout } from "@/lib/checkout";
import { canPurchaseBuyAll, canPurchasePack, hasPaidPlaySkuPath } from "@/lib/catalog";
import { hasPlayBillingBridge, startPlayBuyAll, startPlayPackBuy } from "@/lib/play-billing";
import { PLAY_SKU_NOT_ON_SALE, isPlayWrap } from "@/lib/play-app";
import { currentPlayAppSellsPack } from "@/lib/play-skus";
import { useUnlocks } from "@/hooks/use-unlocks";

const CARO_PACK_ID = "caro-kann-black";

type Props = {
  pack: Pack;
  onDone: () => void;
  onOpenCaro?: () => void;
};

/**
 * Clean completion moment after passing Test with zero mistakes on the final
 * Italian Game line. Screen 1 is the all-green mastery card.
 * Screen 2 introduces the Caro-Kann for Black as the natural next pack.
 */
export function ItalianMasteryModal({ pack, onDone, onOpenCaro }: Props) {
  const [step, setStep] = useState<"summary" | "next">("summary");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { state, subscribed, buyPack, buyAll, paymentsEnabled } = useUnlocks();
  const { user, isPending } = useCurrentUserState();
  const signedIn = !!user && !user.isDevFallback;

  const ownsCaro = subscribed || state.packs.includes(CARO_PACK_ID);
  const moveCount = pack.lines.reduce(
    (sum, line) => sum + Math.ceil(line.plies.length / 2),
    0,
  );

  const startPurchase = async (kind: "caro" | "buy_all") => {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      if (isPlayWrap()) {
        if (isPending) {
          setError("Please wait...");
          return;
        }
        if (!signedIn) {
          savePendingCheckout(
            kind === "caro" ? { kind: "pack", packId: CARO_PACK_ID } : { kind: "buy_all" },
          );
          window.location.href = "/login?next=checkout";
          return;
        }
        if (!hasPlayBillingBridge()) {
          setError(PLAY_SKU_NOT_ON_SALE);
          return;
        }
        if (kind === "caro") {
          if (
            !canPurchasePack(CARO_PACK_ID) ||
            !currentPlayAppSellsPack(CARO_PACK_ID) ||
            !hasPaidPlaySkuPath({ id: CARO_PACK_ID, isFree: false })
          ) {
            setError(PLAY_SKU_NOT_ON_SALE);
            return;
          }
          const unlocks = await startPlayPackBuy(CARO_PACK_ID);
          if (unlocks) {
            onOpenCaro ? onOpenCaro() : onDone();
          }
          return;
        }
        if (!canPurchaseBuyAll()) {
          setError(PLAY_SKU_NOT_ON_SALE);
          return;
        }
        const unlocks = await startPlayBuyAll();
        if (unlocks) onDone();
        return;
      }

      const live =
        paymentsEnabled === true
          ? true
          : paymentsEnabled === false
            ? false
            : await fetchPaymentsEnabled();
      if (live) {
        if (isPending) {
          setError("Please wait...");
          return;
        }
        if (!signedIn) {
          savePendingCheckout(
            kind === "caro" ? { kind: "pack", packId: CARO_PACK_ID } : { kind: "buy_all" },
          );
          window.location.href = "/login?next=checkout";
          return;
        }
        const url =
          kind === "caro"
            ? await startCheckout("pack", CARO_PACK_ID)
            : await startCheckout("buy_all");
        window.location.href = url;
        return;
      }

      if (kind === "caro") {
        buyPack(CARO_PACK_ID);
        onOpenCaro ? onOpenCaro() : onDone();
      } else {
        buyAll();
        onDone();
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Payment failed";
      if (message === "Sign in required") {
        savePendingCheckout(
          kind === "caro" ? { kind: "pack", packId: CARO_PACK_ID } : { kind: "buy_all" },
        );
        window.location.href = "/login?next=checkout";
        return;
      }
      setError(message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="italian-mastery-title"
      data-italian-mastery={step}
      style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom, 0px))" }}
    >
      {step === "summary" ? (
        <div
          className="w-full max-w-md overflow-hidden rounded-2xl border border-border bg-bg-elevated shadow-2xl"
          data-italian-mastery-card
        >
          <HomeOverlayBar className="home-overlay-bar--card" />
          <div className="px-5 pb-5 pt-2">
            <p className="m-0 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-success">
              Opening Lab
            </p>
            <h2
              id="italian-mastery-title"
              className="mt-2 font-display text-[1.45rem] font-bold leading-snug tracking-tight text-fg"
            >
              Italian Game, {pack.lines.length} lines, {moveCount} moves, mastered
            </h2>
            <p className="mt-2.5 text-[0.9rem] leading-relaxed text-fg-muted">
              You have the whole Italian under your belt now, from the quiet centre to the sharpest traps.
            </p>

            <div
              className="mt-4 grid grid-cols-2 gap-1.5"
              aria-label="Completed Italian Game lines"
            >
              {pack.lines.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex items-center gap-1.5 rounded-lg border border-success/30 bg-success-soft px-2.5 py-1.5"
                >
                  <span className="grid size-4 shrink-0 place-items-center rounded-full bg-success text-white">
                    <Check className="size-2.5" strokeWidth={3} aria-hidden />
                  </span>
                  <span className="min-w-0 truncate text-[0.72rem] font-semibold text-success">
                    {idx + 1}. {item.name}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setStep("next")}
              className="mt-5 min-h-12 w-full rounded-2xl bg-accent px-4 py-3 text-[0.95rem] font-bold text-accent-fg active:scale-[0.99]"
            >
              Continue
            </button>
          </div>
        </div>
      ) : (
        <div
          className="w-full max-w-md overflow-hidden rounded-2xl border border-border bg-bg-elevated shadow-2xl"
          data-italian-next-card
        >
          <HomeOverlayBar className="home-overlay-bar--card" />
          <div className="px-5 pb-5 pt-2">
            <h2
              id="italian-mastery-title"
              className="m-0 font-display text-[1.5rem] font-bold leading-tight tracking-tight text-fg"
            >
              White is sorted.
            </h2>
            <p className="mt-2.5 text-[0.92rem] leading-relaxed text-fg-muted">
              The Caro-Kann for Black is the natural next pack, giving you the same calm preparation with the black pieces.
            </p>

            <div className="mt-5 space-y-2.5">
              {ownsCaro ? (
                <button
                  type="button"
                  onClick={() => (onOpenCaro ? onOpenCaro() : onDone())}
                  className="min-h-12 w-full rounded-2xl bg-accent px-4 py-3 text-[0.95rem] font-bold text-accent-fg active:scale-[0.99]"
                >
                  Open the Caro-Kann
                </button>
              ) : (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void startPurchase("caro")}
                  className="min-h-12 w-full rounded-2xl bg-accent px-4 py-3 text-[0.95rem] font-bold text-accent-fg active:scale-[0.99] disabled:opacity-60"
                >
                  Add the Caro-Kann · £1.99
                </button>
              )}

              {!subscribed && canPurchaseBuyAll() && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void startPurchase("buy_all")}
                  className="min-h-12 w-full rounded-2xl border border-border bg-bg-subtle px-4 py-3 text-[0.92rem] font-semibold text-fg active:scale-[0.99] disabled:opacity-60"
                >
                  Or unlock all 13 packs · £10.99
                </button>
              )}
            </div>

            {!subscribed && canPurchaseBuyAll() && (
              <div className="mt-3 space-y-1 text-center text-[0.78rem] leading-relaxed text-fg-subtle">
                <p className="m-0">
                  Every pack, plus any we add later. One payment, no subscription.
                </p>
                <p className="m-0">13 packs for less than the price of six</p>
              </div>
            )}

            {error && (
              <p className="mt-3 text-center text-[0.8rem] font-medium text-danger" role="alert">
                {error}
              </p>
            )}

            <button
              type="button"
              disabled={busy}
              onClick={onDone}
              className="mt-4 min-h-10 w-full rounded-xl px-4 py-2 text-[0.88rem] font-medium text-fg-muted hover:text-fg disabled:opacity-50"
            >
              Not now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
