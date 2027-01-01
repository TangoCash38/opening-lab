import { createFileRoute } from "@tanstack/react-router";
import { OpeningsIndex } from "@/components/opening-lab/opening-doc";
import { openingPages } from "@/lib/seo";

export const Route = createFileRoute("/openings")({
  loader: () => openingPages(),
  component: OpeningsRoute,
});

function OpeningsRoute() {
  return <OpeningsIndex pages={Route.useLoaderData()} />;
}
