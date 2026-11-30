import { createFileRoute } from "@tanstack/react-router";
import { CreatorPacksDashboard } from "@/components/opening-lab/creator-packs-dashboard";
import { CreatorPacksRoute } from "@/components/opening-lab/creator-packs-frame";

export const Route = createFileRoute("/creator-packs_/dashboard")({
  component: CreatorPacksDashboardRoute,
  head: () => ({
    meta: [
      { title: "Your learning packs · Opening Lab" },
      { name: "robots", content: "noindex, nofollow" },
      {
        name: "description",
        content: "Your creator learning packs. One in review stays visible only to you until Opening Lab approves it.",
      },
    ],
  }),
});

function CreatorPacksDashboardRoute() {
  return (
    <CreatorPacksRoute current="dashboard">
      <CreatorPacksDashboard />
    </CreatorPacksRoute>
  );
}
