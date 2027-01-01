import { HomeButton } from "@/components/opening-lab/home-button";
import { HomeNavigationContext, prepareAppHome, stopHomeNarration } from "@/lib/home-navigation";
import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { CircleHelp, UserRound } from "lucide-react";
import { PACKS, type OpeningLine, type Pack } from "@/data/packs";
import {
  isComingSoonClosed,
  isPackComingSoon,
  isPackVisible,
  readRequestedGym,
  readRequestedPackId,
  VISIBLE_PACK_IDS,
} from "@/lib/catalog";
import {
  considerPlayReview,
  loadPlayReviewState,
  savePlayReviewState,
} from "@/lib/play-review";
import { isClassicSamplePack } from "@/lib/classic-sample";
import {
  gymPackFromLine,
  isGymPack,
  readGymLine,
  type GymLine,
} from "@/lib/gym-line";
import { soundSelect } from "@/lib/sounds";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { Link } from "@tanstack/react-router";
import { getProgressStore, hasSeenOnboarding, isLineComplete, markOnboardingSeen } from "@/lib/progress";
import { useProgress } from "@/hooks/use-progress";
import { useUnlocks } from "@/hooks/use-unlocks";
import {
  I18nProvider,
  useT,
} from "@/lib/i18n";
import { initBoardTheme } from "@/lib/board-theme";
import { initColorScheme } from "@/lib/color-scheme";
import { isPlayApp, isPlayWrap } from "@/lib/play-app";
import type { TrainStartOptions } from "@/lib/london-warmup";
import { FeedbackView } from "./feedback-view";
import { GuideView } from "./guide-view";
import { LandingHome } from "./home-intro";
import { PackList } from "./pack-list";
import { ReportLineView } from "./report-line";
import { TrainView } from "./train-view";
import { CreateOwnView } from "./create-own-view";
import { Onboarding } from "./onboarding";
import { ColorSchemeToggle } from "./color-scheme-toggle";
import { LangToggle } from "./lang-picker";
import { accessibleCandidates } from "./today-strip";

type View = "landing" | "home" | "train" | "guide" | "create" | "report" | "feedback";
type TrainMode = "learn" | "practice";

function scrollAppTop() {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

export function OpeningLabApp() {
  const [homeEpoch, setHomeEpoch] = useState(0);
  const resetHome = useCallback(() => {
    prepareAppHome();
    if (window.location.search || window.location.hash) {
      window.location.assign("/");
      return;
    }
    setHomeEpoch((epoch) => epoch + 1);
    scrollAppTop();
    requestAnimationFrame(() => scrollAppTop());
  }, []);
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
      <HomeNavigationContext.Provider value={resetHome}>
        <OpeningLabInner key={homeEpoch} />
      </HomeNavigationContext.Provider>
    </I18nProvider>
  );
}

function OpeningLabInner() {
  const t = useT();
  const [view, setView] = useState<View>("landing");
  const [returnView, setReturnView] = useState<View>("landing");
  const [focusPackId, setFocusPackId] = useState<string | null>(null);
  const [active, setActive] = useState<{
    pack: Pack;
    line: OpeningLine;
    mode: TrainMode;
    plyLimit?: number;
    startPly?: number;
    autoRunTheGame?: boolean;
    startNow?: boolean;
    /** Homepage board tap. Practice only. End card stays on this board. */
    freeTry?: boolean;
  } | null>(null);
  const [queue, setQueue] = useState<
    { pack: Pack; line: OpeningLine; mode: TrainMode }[]
  >([]);
  const [showOnboarding, setShowOnboarding] = useState(
    false /* onboard after mount */
  );
  const [playSurface, setPlaySurface] = useState(false);
  const [buyAllNonce, setBuyAllNonce] = useState(0);

  const { complete, markLearned, failPractice, markTest, dueQueue, line: lineProgress } =
    useProgress();
  const { canAccess, state, subscribed } = useUnlocks();

  const canTrainPack = useCallback(
    (pack: Pick<Pack, "id"> | string): boolean => {
      if (isGymPack(pack)) return true;
      if (isClassicSamplePack(pack)) return !isPlayWrap();
      if (!isPackVisible(pack)) return false;
      const id = typeof pack === "string" ? pack : pack.id;
      return !isComingSoonClosed(id, state.packs, subscribed);
    },
    [state.packs, subscribed],
  );

  /** Branded landing. Pack list is the gym (`home`), not this. */
  const goHome = () => {
    if (!window.dispatchEvent(new Event("opening-lab:home-request", { cancelable: true }))) return;
    prepareAppHome();
    stopHomeNarration();
    setQueue([]);
    setActive(null);
    setFocusPackId(null);
    setView("landing");
    scrollAppTop();
    requestAnimationFrame(() => scrollAppTop());
  };

  const goPacks = (packId?: string | null) => {
    setQueue([]);
    setActive(null);
    setFocusPackId(packId ?? null);
    setView("home");
    scrollAppTop();
    requestAnimationFrame(() => scrollAppTop());
  };

  const openGuide = () => {
    setReturnView(view);
    setView("guide");
    scrollAppTop();
    requestAnimationFrame(() => scrollAppTop());
  };

  const openCreate = () => {
    setView("create");
    scrollAppTop();
    requestAnimationFrame(() => scrollAppTop());
  };

  const openReport = () => {
    setReturnView(view);
    setView("report");
    scrollAppTop();
    requestAnimationFrame(() => scrollAppTop());
  };

  const openFeedback = () => {
    setReturnView(view);
    setView("feedback");
    scrollAppTop();
    requestAnimationFrame(() => scrollAppTop());
  };

  const leaveOverlay = () => {
    setView(
      returnView === "guide" || returnView === "report" || returnView === "feedback"
        ? "landing"
        : returnView,
    );
    scrollAppTop();
    requestAnimationFrame(() => scrollAppTop());
  };

  useLayoutEffect(() => {
    setPlaySurface(isPlayWrap());
  }, []);

  useEffect(() => {
    /* Home shows the free Scotch board first. No blocking overlay. */
    if (!hasSeenOnboarding()) markOnboardingSeen();
  }, []);

  useEffect(() => {
    const packId = readRequestedPackId();
    if (packId) {
      if (!isPackVisible(packId) && !isGymPack(packId)) {
        goHome();
        return;
      }
      // Website deep link into a live pack (Square Memory → Ruy Lopez intro).
      // Play keeps the landing. This does not start a purchase.
      if (isPlayWrap()) return;
      if (isPackVisible(packId) && !isPackComingSoon(packId)) goPacks(packId);
      return;
    }
    // Square Memory celebration → the pack list. Play keeps the landing.
    if (readRequestedGym() && !isPlayWrap()) goPacks();
  }, []);

  useEffect(() => {
    if (view === "train" && active && !canTrainPack(active.pack)) {
      goHome();
    }
  }, [view, active, canTrainPack]);

  const goOpenNow = () => {
    setQueue([]);
    setActive(null);
    setFocusPackId(null);
    setView("landing");
    scrollAppTop();
    window.setTimeout(() => {
      document.getElementById("landing-open-now")?.scrollIntoView({
        behavior: "auto",
        block: "start",
      });
    }, 60);
  };

  const openFeedbackFromFreeTry = () => {
    setActive(null);
    setReturnView("landing");
    setView("feedback");
    scrollAppTop();
    requestAnimationFrame(() => scrollAppTop());
  };

  const startLine = (
    pack: Pack,
    line: OpeningLine,
    mode: TrainMode = "learn",
    options?: TrainStartOptions,
  ) => {
    if (!canTrainPack(pack)) {
      goHome();
      return;
    }
    setActive({
      pack,
      line,
      mode,
      plyLimit: options?.plyLimit,
      startPly: options?.startPly,
      autoRunTheGame: options?.autoRunTheGame,
      startNow: options?.startNow,
    });
    setView("train");
    soundSelect();
    scrollAppTop();
    requestAnimationFrame(() => scrollAppTop());
  };

  const startGymLine = (gym: GymLine) => {
    if (playSurface) return;
    const pack = gymPackFromLine(gym);
    const opening = pack.lines[0];
    if (!opening) return;
    setActive({ pack, line: opening, mode: "learn" });
    setView("train");
    soundSelect();
    scrollAppTop();
    requestAnimationFrame(() => scrollAppTop());
  };

  const resolveQueue = (
    items: { packId: string; lineId: string; mode: TrainMode }[],
  ) => {
    const resolved: { pack: Pack; line: OpeningLine; mode: TrainMode }[] = [];
    for (const item of items) {
      const pack = PACKS.find((p) => p.id === item.packId);
      const line = pack?.lines.find((l) => l.id === item.lineId);
      if (pack && line && canTrainPack(pack)) {
        resolved.push({ pack, line, mode: item.mode });
      }
    }
    return resolved;
  };

  const trainNext = () => {
    if (queue.length > 0) {
      const [next, ...rest] = queue;
      setQueue(rest);
      startLine(next!.pack, next!.line, next!.mode);
      return;
    }
    const items = resolveQueue(dueQueue(accessibleCandidates(canAccess, state.packs, subscribed)));
    const remaining = items.filter(
      (it) => !(active && it.line.id === active.line.id),
    );
    if (remaining.length > 0) {
      const [next, ...rest] = remaining;
      setQueue(rest);
      startLine(next!.pack, next!.line, next!.mode);
      return;
    }
    goPacks(active?.pack.id);
  };

  const scotchLine1 = useMemo(() => {
    const pack = PACKS.find((p) => p.id === "italian-white");
    const line = pack?.lines.find((l) => l.id === "it1") ?? pack?.lines[0];
    if (!pack || !line || !isPackVisible(pack)) return null;
    return { pack, line };
  }, []);

  const dismissOnboarding = () => {
    markOnboardingSeen();
    setShowOnboarding(false);
  };

  const surface = playSurface ? "play" : "website";
  const showAppHeader = view !== "landing";

  return (
    <div
      className={`app-shell bg-bg text-fg${view === "landing" ? " app-shell--landing" : ""}`}
      data-surface={surface}
      data-app-view={view}
    >
      {showAppHeader ? (
      <header className="app-header z-30 border-b border-border/80">
        <div
          className="app-header-inner mx-auto flex w-full items-center gap-2 px-3 pb-2.5"
          style={{ paddingTop: "0.65rem" }}
        >
          <HomeButton className="app-header-home" data-header-home onHome={goHome} />
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <img
              className="app-header-logo"
              src="/brand/opening-lab-logo.png"
              alt=""
              width={36}
              height={36}
              draggable={false}
            />
            <div className="min-w-0">
              <strong className="block truncate text-[0.95rem] font-semibold tracking-tight">
                Opening Lab
              </strong>
              <span className="app-header-sub">
                {t("Guided practice · memory tests")}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <LangToggle />
            <ColorSchemeToggle />
            <button
              type="button"
              onClick={openGuide}
              className="header-icon-btn"
              aria-label={t("Help and guide")}
              title={t("Help")}
            >
              <CircleHelp className="size-[22px]" strokeWidth={1.75} />
            </button>
            <AccountButton />
          </div>
        </div>
      </header>
      ) : null}

      <main
        className={`app-main mx-auto w-full${view === "landing" ? " app-main--landing" : ""}`}
        style={
          view === "landing"
            ? undefined
            : {
                paddingTop: "0.55rem",
                paddingBottom: "max(2.75rem, env(safe-area-inset-bottom, 0px))",
                paddingLeft: "max(0.9rem, env(safe-area-inset-left, 0px))",
                paddingRight: "max(0.9rem, env(safe-area-inset-right, 0px))",
              }
        }
      >
        {view === "landing" && (
          <LandingHome
            onOpenPack={(packId) => goPacks(packId)}
            onSupport={openGuide}
            onFeedback={openFeedback}
            onCreateOwn={openCreate}
            onReport={openReport}
            onBuyAll={() => {
              setBuyAllNonce((n) => n + 1);
              goPacks();
            }}
          />
        )}
        {view === "home" && (
          <PackList
            buyAllNonce={buyAllNonce}
            focusPackId={focusPackId}
            onStartLine={startLine}
            onHowToPlay={openGuide}
            onCreateOwn={openCreate}
            onFeedback={openFeedback}
            onReportLine={openReport}
          />
        )}
        {view === "guide" && (
          <GuideView
            onBack={leaveOverlay}
            onShowIntro={goHome}
          />
        )}
        {view === "report" && <ReportLineView onBack={leaveOverlay} />}
        {view === "feedback" && <FeedbackView onBack={leaveOverlay} />}
        {view === "create" && (
          <CreateOwnView
            initial={readGymLine()}
            onPractice={startGymLine}
            onHome={goHome}
          />
        )}
        {view === "train" && active && canTrainPack(active.pack) && (
          <TrainView
            key={
              isGymPack(active.pack)
                ? `${active.pack.id}-${active.line.side}-${active.line.plies.join(",")}`
                : `${active.pack.id}-${active.line.id}-${active.startPly ?? 0}-${active.plyLimit ?? "all"}`
            }
            pack={active.pack}
            line={active.line}
            initialMode={active.mode}
            gym={isGymPack(active.pack)}
            parkRunTheGame={isClassicSamplePack(active.pack)}
            autoRunTheGame={active.autoRunTheGame === true}
            startNow={active.startNow === true}
            plyLimit={active.plyLimit}
            startPly={active.startPly}
            testLocked={
              active.plyLimit != null ||
              (isGymPack(active.pack) && !lineProgress(active.line.id).learned)
            }
            onModeChange={(mode) =>
              setActive((prev) => (prev ? { ...prev, mode } : prev))
            }
            onBack={
              isGymPack(active.pack) && !playSurface
                ? () => {
                    setActive(null);
                    setView("create");
                    scrollAppTop();
                  }
                : () => goPacks(active.pack.id)
            }
            onLineComplete={() => {
              complete(active.line.id);
              maybeAskForPlayReview(active.pack);
            }}
            onLearnDone={() => markLearned(active.line.id)}
            onPracticeFail={() => failPractice(active.line.id)}
            onTestPly={(plyIndex) => markTest(active.line.id, plyIndex)}
            onTrainNext={trainNext}
            hasNextDue={queue.length > 0}
            onPracticeNext={(nextLine) =>
              startLine(active.pack, nextLine, "learn")
            }
            freeTry={active.freeTry === true}
            onFreeTryBuyAll={() => {
              setBuyAllNonce((n) => n + 1);
              goPacks();
            }}
            onFreeTryPickPack={goOpenNow}
            onFreeTryMoreFree={() => goPacks()}
            onFreeTryFeedback={openFeedbackFromFreeTry}
            onOpenPack={(packId) => goPacks(packId)}
          />
        )}
      </main>

      {showOnboarding && scotchLine1 && (
        <Onboarding
          onStartScotch={() => {
            dismissOnboarding();
            startLine(scotchLine1.pack, scotchLine1.line, "learn");
          }}
          onSkip={dismissOnboarding}
        />
      )}
    </div>
  );
}

type PlayReviewBridge = {
  requestReview?: () => void;
};

/** Play only. The website has no rating sheet. Google decides if the sheet shows. */
function maybeAskForPlayReview(pack: Pack) {
  if (typeof window === "undefined" || !isPlayApp()) return;
  const bridge = (window as Window & { OpeningLabPlay?: PlayReviewBridge }).OpeningLabPlay;
  const store = getProgressStore();
  const completedLineCount = Object.values(store.lines).filter((line) => isLineComplete(line)).length;
  const packReviewable = (VISIBLE_PACK_IDS as readonly string[]).includes(pack.id);
  const packLinesComplete = packReviewable
    ? pack.lines.filter((line) => {
        const saved = store.lines[line.id];
        return saved ? isLineComplete(saved) : false;
      }).length
    : 0;
  const decision = considerPlayReview({
    playApp: true,
    hasBridge: typeof bridge?.requestReview === "function",
    now: Date.now(),
    state: loadPlayReviewState(),
    completedLineCount,
    packReviewable,
    packLineCount: packReviewable ? pack.lines.length : 0,
    packLinesComplete,
  });
  if (!decision.ask || typeof bridge?.requestReview !== "function") return;
  try {
    bridge.requestReview();
  } catch {
    return;
  }
  savePlayReviewState(decision.next);
}

function AccountButton() {
  const t = useT();
  const { user, isPending } = useCurrentUserState();

  if (isPending) {
    return <div className="header-account-btn header-account-btn--pending" aria-hidden />;
  }

  const initial = (user?.displayName ?? user?.primaryEmail ?? "A").charAt(0).toUpperCase();

  return (
    <Link
      to="/login"
      className="header-account-btn no-underline"
      data-header-account
      aria-label={t("Account")}
      title={t("Account")}
    >
      <span className="header-account-mark" aria-hidden>
        {user?.profileImageUrl ? (
          <img src={user.profileImageUrl} alt="" className="size-full object-cover" />
        ) : user ? (
          <span className="header-account-initial">{initial}</span>
        ) : (
          <UserRound className="size-[18px]" strokeWidth={1.75} />
        )}
      </span>
      <span className="header-home-label">{t("Account")}</span>
    </Link>
  );
}
