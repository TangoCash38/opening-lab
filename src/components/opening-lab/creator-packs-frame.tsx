import { useLayoutEffect, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { creatorInitials, type CreatorHue } from "@/data/creator-packs-demo";
import { initBoardTheme } from "@/lib/board-theme";
import { creatorPacksRoutesOpen } from "@/lib/creator-packs-flag";
import { CREATOR_PACKS_HELP_EMAIL } from "@/lib/creator-packs-help";
import { initColorScheme } from "@/lib/color-scheme";
import { I18nProvider, useT } from "@/lib/i18n";

export type CreatorPacksScreen =
  | "browse"
  | "pack"
  | "become"
  | "editor"
  | "ratings"
  | "help"
  | "dashboard"
  | "admin"
  | "agreement";

type RouteProps = {
  current: CreatorPacksScreen;
  children: ReactNode;
};

export function CreatorPacksRoute({ current, children }: RouteProps) {
  const open = creatorPacksRoutesOpen();

  useLayoutEffect(() => {
    const stopBoard = initBoardTheme();
    const stopColor = initColorScheme();
    return () => {
      stopBoard();
      stopColor();
    };
  }, []);

  return (
    <I18nProvider>
      <div data-surface="website" data-creator-packs-page>
        {open ? (
          <CreatorPacksFrame current={current}>{children}</CreatorPacksFrame>
        ) : (
          <CreatorPacksClosed />
        )}
      </div>
    </I18nProvider>
  );
}

function CreatorPacksClosed() {
  return (
    <main className="creator-packs" data-creator-packs-closed>
      <div className="creator-packs-inner">
        <Link to="/" className="creator-packs-back">
          ← Home
        </Link>
        <h1 className="creator-packs-title">Not on the live site</h1>
        <p className="creator-packs-lede">
          This preview stays off Opening Lab. The live learning packs are unchanged.
        </p>
      </div>
    </main>
  );
}

function CreatorPacksFrame({ current, children }: RouteProps) {
  const t = useT();
  return (
    <main className="creator-packs" data-creator-packs-screen={current}>
      <div className="creator-packs-inner">
        <Link to="/" className="creator-packs-back">
          {t("← Back")}
        </Link>
        <aside className="creator-packs-test" data-creator-packs-test role="note">
          <p className="creator-packs-kicker">Test period</p>
          <p>
            Creator learning packs are in a test period. Things may change while we fine-tune them. Questions?{" "}
            <a href={`mailto:${CREATOR_PACKS_HELP_EMAIL}`}>{CREATOR_PACKS_HELP_EMAIL}</a>
          </p>
        </aside>
        <nav className="creator-packs-nav" aria-label="Creator learning packs">
          <Link
            to="/creator-packs"
            className={current === "browse" ? "is-on" : undefined}
            data-creator-nav="browse"
          >
            Learning packs
          </Link>
          <Link
            to="/creator-packs/become"
            className={current === "become" ? "is-on" : undefined}
            data-creator-nav="become"
          >
            Become a creator
          </Link>
          <Link
            to="/creator-packs/editor"
            className={current === "editor" ? "is-on" : undefined}
            data-creator-nav="editor"
          >
            Learning pack editor
          </Link>
          <Link
            to="/creator-packs/dashboard"
            className={current === "dashboard" ? "is-on" : undefined}
            data-creator-nav="dashboard"
          >
            Your learning packs
          </Link>
          <Link
            to="/creator-packs/ratings"
            className={current === "ratings" ? "is-on" : undefined}
            data-creator-nav="ratings"
          >
            Ratings
          </Link>
          <Link
            to="/creator-packs/help"
            className={current === "help" ? "is-on" : undefined}
            data-creator-nav="help"
          >
            Need help?
          </Link>
        </nav>
        {children}
      </div>
    </main>
  );
}

export function CreatorAvatar({ name, hue }: { name: string; hue: CreatorHue }) {
  return (
    <span className={`creator-avatar creator-avatar--${hue}`} aria-hidden>
      {creatorInitials(name)}
    </span>
  );
}
