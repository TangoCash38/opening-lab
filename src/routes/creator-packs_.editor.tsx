import { createFileRoute } from "@tanstack/react-router";
import { CreatorPacksEditor } from "@/components/opening-lab/creator-packs-editor";
import { CreatorPacksRoute } from "@/components/opening-lab/creator-packs-frame";

export const Route = createFileRoute("/creator-packs_/editor")({
  component: CreatorPacksEditorRoute,
  head: () => ({
    meta: [
      { title: "Learning pack editor · Opening Lab" },
      { name: "robots", content: "noindex, nofollow" },
      {
        name: "description",
        content: "Create a learning pack. Set a position, add lines, and submit it for review.",
      },
    ],
  }),
});

function CreatorPacksEditorRoute() {
  return (
    <CreatorPacksRoute current="editor">
      <CreatorPacksEditor />
    </CreatorPacksRoute>
  );
}
