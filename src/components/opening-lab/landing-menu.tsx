import { HomeButton } from "@/components/opening-lab/home-button";
import { useEffect, useId, useLayoutEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useOverlayHistory } from "@/hooks/use-overlay-history";
import { creatorPacksPreviewEnabled } from "@/lib/creator-packs-flag";
import { openLegalDocument } from "@/lib/legal-nav";
import { isPlayApp } from "@/lib/play-app";
import {
  getColorScheme,
  setColorScheme,
  subscribeColorScheme,
  type ColorScheme,
} from "@/lib/color-scheme";
import { useT } from "@/lib/i18n";
import { LangToggle } from "./lang-picker";

type Props = {
  onCreateOwn: () => void;
  onReport: () => void;
  onSupport: () => void;
  onFeedback: () => void;
};

/** Site menu. Support, Feedback, and Account live here, not on the home bar. */
export function LandingMenu({ onCreateOwn, onReport, onSupport, onFeedback }: Props) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const [scheme, setScheme] = useState<ColorScheme>("dark");
  const [onWebsite, setOnWebsite] = useState(false);
  const [showCreatorPacks, setShowCreatorPacks] = useState(false);

  useOverlayHistory(open, () => setOpen(false), "landing-menu");

  useLayoutEffect(() => {
    setScheme(getColorScheme());
    setOnWebsite(!isPlayApp());
    setShowCreatorPacks(creatorPacksPreviewEnabled() && !isPlayApp());
    return subscribeColorScheme(() => setScheme(getColorScheme()));
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const pick = (fn: () => void) => {
    setOpen(false);
    fn();
  };

  const dark = scheme === "dark";

  return (
    <div className="landing-menu">
      <button
        type="button"
        className="landing-menu-btn"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={t("Menu")}
        data-landing-menu
      >
        <Menu className="size-5" strokeWidth={2} aria-hidden />
        <span>{t("Menu")}</span>
      </button>
      {open ? (
        <div
          className="home-menu-backdrop"
          role="presentation"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="home-menu-panel"
            data-landing-menu-sheet
            onClick={(event) => event.stopPropagation()}
          >
            <div className="home-sheet-heading">
              <h2 id={titleId} className="m-0 px-1 pb-2 font-display text-lg font-bold">
              {t("Menu")}
            </h2>
              <HomeButton />
            </div>
            <div className="flex flex-col gap-1.5">
              {onWebsite ? (
                <>
                  <Link
                    to="/openings"
                    className="home-menu-item no-underline"
                    data-menu-openings
                    onClick={(event) => {
                      event.preventDefault();
                      window.location.assign("/openings");
                    }}
                  >
                    Openings
                  </Link>
                  <Link
                    to="/grandmaster-vision"
                    className="home-menu-item no-underline"
                    data-menu-vision
                    onClick={(event) => {
                      // Closing the sheet pops the overlay history entry and
                      // undoes a client navigation. Load the page directly
                      // and leave the sheet mounted until unload.
                      event.preventDefault();
                      window.location.assign("/grandmaster-vision");
                    }}
                  >
                    Grandmaster Vision
                  </Link>
                  {showCreatorPacks ? (
                    <Link
                      to="/creator-packs"
                      className="home-menu-item no-underline"
                      data-menu-creator-packs
                      onClick={(event) => {
                        event.preventDefault();
                        window.location.assign("/creator-packs");
                      }}
                    >
                      Creator learning packs
                    </Link>
                  ) : null}
                </>
              ) : null}
              <button
                type="button"
                className="home-menu-item"
                data-menu-create
                onClick={() => pick(onCreateOwn)}
              >
                {t("Create your own")}
              </button>
              <button
                type="button"
                className="home-menu-item"
                data-menu-support
                onClick={() => pick(onSupport)}
              >
                {t("Support")}
              </button>
              <button
                type="button"
                className="home-menu-item"
                data-menu-feedback
                onClick={() => pick(onFeedback)}
              >
                {t("Feedback")}
              </button>
              <button
                type="button"
                className="home-menu-item"
                data-menu-report
                onClick={() => pick(onReport)}
              >
                {t("Report incorrect line")}
              </button>
              <div className="landing-menu-row" data-menu-language>
                <span>{t("Language")}</span>
                <LangToggle />
              </div>
              <button
                type="button"
                className="home-menu-item landing-menu-split"
                data-menu-theme
                onClick={() => setColorScheme(dark ? "light" : "dark")}
              >
                <span>{t("Theme")}</span>
                <span className="landing-menu-aside">
                  {dark ? t("Light mode") : t("Dark mode")}
                </span>
              </button>
              <Link
                to="/login"
                search={{ forgot: undefined }}
                className="home-menu-item no-underline"
                data-menu-account
                onClick={openLegalDocument}
              >
                {t("Account")}
              </Link>
              <Link
                to="/terms"
                className="home-menu-item no-underline"
                data-menu-terms
                onClick={openLegalDocument}
              >
                {t("Terms")}
              </Link>
              <Link
                to="/privacy"
                className="home-menu-item no-underline"
                data-menu-privacy
                onClick={openLegalDocument}
              >
                {t("Privacy Policy")}
              </Link>
              <button
                type="button"
                className="home-menu-close"
                onClick={() => setOpen(false)}
              >
                {t("Close")}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
