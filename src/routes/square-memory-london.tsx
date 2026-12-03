import { useLayoutEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/square-memory-london")({
  component: SquareMemoryLondonRedirect,
  head: () => ({
    meta: [
      { title: "Square Memory | Opening Lab" },
      { name: "robots", content: "noindex, nofollow" },
      {
        name: "description",
        content:
          "Square Memory is a free Opening Lab exercise. Watch a sequence of squares, then tap them back in order.",
      },
    ],
  }),
});

function SquareMemoryLondonRedirect() {
  useLayoutEffect(() => {
    window.location.replace("/square-memory");
  }, []);
  return null;
}
