import { createFileRoute } from "@tanstack/react-router";
import { CreatorPacksPack } from "@/components/opening-lab/creator-packs-pack";
import { CreatorPacksRoute } from "@/components/opening-lab/creator-packs-frame";

export const Route = createFileRoute("/creator-packs_/pack/$packId")({
  component: CreatorPacksPackRoute,
  head: () => ({
    meta: [
      { title: "Creator learning pack · Opening Lab" },
      { name: "robots", content: "noindex, nofollow" },
      {
        name: "description",
        content: "A creator learning pack on Opening Lab. The first line is free to try. Buying unlocks the rest.",
      },
    ],
  }),
});

function CreatorPacksPackRoute() {
  const { packId } = Route.useParams();
  return (
    <CreatorPacksRoute current="pack">
      <CreatorPacksPack packId={packId} />
    </CreatorPacksRoute>
  );
}
