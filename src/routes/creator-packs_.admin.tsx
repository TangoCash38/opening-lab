import { createFileRoute } from "@tanstack/react-router";
import { CreatorPacksAdmin } from "@/components/opening-lab/creator-packs-admin";
import { CreatorPacksRoute } from "@/components/opening-lab/creator-packs-frame";

export const Route = createFileRoute("/creator-packs_/admin")({
  component: CreatorPacksAdminRoute,
  head: () => ({
    meta: [
      { title: "Learning pack review · Opening Lab" },
      { name: "robots", content: "noindex, nofollow" },
      {
        name: "description",
        content: "Learning pack review for Opening Lab. Restricted to the review account.",
      },
    ],
  }),
});

function CreatorPacksAdminRoute() {
  return (
    <CreatorPacksRoute current="admin">
      <CreatorPacksAdmin />
    </CreatorPacksRoute>
  );
}
