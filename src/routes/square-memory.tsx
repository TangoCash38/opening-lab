import { useLayoutEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SquareMemory } from "@/components/opening-lab/square-memory";
import { initBoardTheme } from "@/lib/board-theme";
import { initColorScheme } from "@/lib/color-scheme";
import { I18nProvider } from "@/lib/i18n";

export const Route = createFileRoute("/square-memory")({
  component: SquareMemoryRoute,
  head: () => ({
    meta: [
      { title: "Square Memory | Opening Lab" },
      {
        name: "description",
        content:
          "Square Memory is a free Opening Lab exercise. Watch a sequence of squares, then tap them back in order.",
      },
    ],
  }),
});

function SquareMemoryRoute() {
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
      <div data-surface="website" data-square-memory-page>
        <SquareMemory />
      </div>
    </I18nProvider>
  );
}
