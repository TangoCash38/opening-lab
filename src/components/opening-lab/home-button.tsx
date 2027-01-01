import {
  useContext,
  useEffect,
  useState,
  type HTMLAttributes,
  type MouseEvent,
} from "react";
import { House } from "lucide-react";
import { readStoredLang, translate, useOptionalT, type Lang } from "@/lib/i18n";
import { HomeNavigationContext, stopHomeNarration } from "@/lib/home-navigation";

type Props = Omit<HTMLAttributes<HTMLElement>, "onClick" | "children"> & {
  onHome?: () => void;
  [key: `data-${string}`]: string | boolean | undefined;
};

/** The same small Home control is used by the app header, other pages and overlays. */
export function HomeButton({ onHome, className, ...rest }: Props) {
  const navigateHome = useContext(HomeNavigationContext);
  const localT = useOptionalT();
  const [stored, setStored] = useState<Lang>("en");

  useEffect(() => {
    if (!localT) setStored(readStoredLang());
  }, [localT]);

  const label = localT ? localT("Home") : translate(stored, "Home");
  const classes = `header-home-btn shared-home-btn${className ? " " + className : ""}`;
  const content = (
    <>
      <House className="header-home-icon" strokeWidth={1.75} aria-hidden />
      <span className="header-home-label">{label}</span>
    </>
  );

  const click = (event: MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    if (
      !onHome &&
      !navigateHome &&
      (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
    ) {
      return;
    }
    event.preventDefault();
    if (onHome) {
      onHome();
      return;
    }
    if (!window.dispatchEvent(new Event("opening-lab:home-request", { cancelable: true }))) return;
    stopHomeNarration();
    if (navigateHome) {
      navigateHome();
      return;
    }
    // Leave the current document intact until the home document loads.
    // Closing an overlay first can traverse backwards and cancel navigation in Play.
    window.location.assign("/");
  };

  if (onHome || navigateHome) {
    return (
      <button
        {...rest}
        type="button"
        className={classes}
        onClick={click}
        aria-label={label}
        data-home-button=""
      >
        {content}
      </button>
    );
  }
  return (
    <a
      {...rest}
      href="/"
      className={classes}
      onClick={click}
      aria-label={label}
      data-home-button=""
    >
      {content}
    </a>
  );
}

export function HomeOverlayBar({ className = "" }: { className?: string }) {
  return (
    <div
      className={`home-overlay-bar ${className}`}
      onClick={(event) => event.stopPropagation()}
      onPointerDown={(event) => event.stopPropagation()}
    >
      <HomeButton />
    </div>
  );
}

