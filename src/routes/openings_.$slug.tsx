import { createFileRoute, notFound } from "@tanstack/react-router";
import { OpeningArticle } from "@/components/opening-lab/opening-doc";
import { openingPageBySlug } from "@/lib/seo";

export const Route = createFileRoute("/openings_/$slug")({
  loader: ({ params }) => {
    const page = openingPageBySlug(params.slug);
    if (!page) throw notFound();
    return page;
  },
  component: OpeningSlugRoute,
});

function OpeningSlugRoute() {
  return <OpeningArticle page={Route.useLoaderData()} />;
}
