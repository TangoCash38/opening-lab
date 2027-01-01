import { createContext } from "react";
import { abandonOverlayHistory } from "@/lib/overlay-history";
import { stopScotchCoachNarration } from "@/lib/scotch-coach-audio";

export const HomeNavigationContext = createContext<(() => void) | null>(null);

export function stopHomeNarration() {
  stopScotchCoachNarration();
  document.querySelectorAll<HTMLMediaElement>("audio, video").forEach((media) => media.pause());
}

export function prepareAppHome() {
  abandonOverlayHistory(window);
}
