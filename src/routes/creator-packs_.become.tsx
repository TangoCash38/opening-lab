import { createFileRoute } from "@tanstack/react-router";
import { CreatorPacksBecome } from "@/components/opening-lab/creator-packs-become";
import { CreatorPacksRoute } from "@/components/opening-lab/creator-packs-frame";

export const Route = createFileRoute("/creator-packs_/become")({
  component: CreatorPacksBecomeRoute,
  head: () => ({
    meta: [
      { title: "Become a creator · Opening Lab" },
      { name: "robots", content: "noindex, nofollow" },
      {
        name: "description",
        content: "Become a creator on Opening Lab. Sign in, choose the name on your learning packs, and submit one for review.",
      },
    ],
  }),
});

function CreatorPacksBecomeRoute() {
  return (
    <CreatorPacksRoute current="become">
      <CreatorPacksBecome />
    </CreatorPacksRoute>
  );
}
