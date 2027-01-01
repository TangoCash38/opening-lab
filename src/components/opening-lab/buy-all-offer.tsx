import { PRICE_BUY_ALL } from "@/data/pricing";
import { Link } from "@tanstack/react-router";
import { canPurchaseBuyAll } from "@/lib/catalog";
import { openLegalDocument } from "@/lib/legal-nav";
import { useT } from "@/lib/i18n";

type Props = {
  onBuy: () => void;
  busy?: boolean;
  error?: string | null;
  /** Hide when this account already unlocks every drill pack. */
  hidden?: boolean;
};

/** One-time Buy all. Shared by the website and the Play wrap. */
export function BuyAllOffer({ onBuy, busy = false, error = null, hidden = false }: Props) {
  const t = useT();
  if (hidden || !canPurchaseBuyAll()) return null;
  return (
    <div className="buy-all-offer-slot">
      <button
        type="button"
        className="buy-all-offer"
        data-buy-all-offer
        onClick={onBuy}
        disabled={busy}
      >
        <span className="buy-all-offer-title">
          {t("Buy all · {price}", { price: PRICE_BUY_ALL })}
        </span>
        <span className="buy-all-offer-copy">
          {t(
            "Every drill pack available now, plus any drill packs we add later. Lessons not included.",
          )}
        </span>
        <span className="buy-all-offer-note">
          {t("One-time purchase. No subscription.")}
        </span>
      </button>
      <p className="buy-all-offer-terms">
        <Link
          to="/terms"
          hash="buy-all-packs"
          className="buy-all-offer-terms-link"
          data-buy-all-terms
          onClick={openLegalDocument}
        >
          {t("See terms")}
        </Link>
      </p>
      {error ? (
        <p className="buy-all-offer-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
