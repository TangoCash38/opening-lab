import { useLayoutEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { DailyPuzzleView } from "@/components/opening-lab/daily-puzzle";
import { initBoardTheme } from "@/lib/board-theme";
import { initColorScheme } from "@/lib/color-scheme";
import { I18nProvider } from "@/lib/i18n";

export const Route = createFileRoute("/puzzle")({
  component: DailyPuzzleRoute,
  head: () => ({
    meta: [
      { title: "Daily puzzle · Opening Lab" },
      {
        name: "description",
        content: "One free chess puzzle a day. Find the best move.",
      },
    ],
  }),
});

function DailyPuzzleRoute() {
  const [ready, setReady] = useState(false);
  useLayoutEffect(() => {
    const stopBoard = initBoardTheme();
    const stopColor = initColorScheme();
    setReady(true);
    return () => {
      stopBoard();
      stopColor();
    };
  }, []);
  if (!ready) return null;
  return (
    <I18nProvider>
      <div data-surface="website" data-daily-puzzle-route>
        <DailyPuzzleView />
      </div>
    </I18nProvider>
  );
}
