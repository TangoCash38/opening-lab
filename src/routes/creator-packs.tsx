import { createFileRoute } from "@tanstack/react-router";
import { CreatorPacksBrowse } from "@/components/opening-lab/creator-packs-browse";
import { CreatorPacksRoute } from "@/components/opening-lab/creator-packs-frame";

export const Route = createFileRoute("/creator-packs")({
  component: CreatorPacksBrowseRoute,
  head: () => ({
    meta: [
      { title: "Creator learning packs · Opening Lab" },
      { name: "robots", content: "noindex, nofollow" },
      {
        name: "description",
        content: "Creator learning packs on Opening Lab. Approved learning packs can be browsed and bought. The programme is in a test period.",
      },
    ],
  }),
});

function CreatorPacksBrowseRoute() {
  return (
    <CreatorPacksRoute current="browse">
      <CreatorPacksBrowse />
    </CreatorPacksRoute>
  );
}
