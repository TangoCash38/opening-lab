import type { OpeningPage } from "@/lib/seo";

const TRAIN =
  "Practice the book moves with a hint, then test yourself from memory.";

export function OpeningsIndex({ pages }: { pages: OpeningPage[] }) {
  const open = pages.filter((page) => page.access.kind !== "coming-soon");
  const soon = pages.filter((page) => page.access.kind === "coming-soon");
  return (
    <main className="opening-doc" data-openings-index>
      <p className="opening-doc-crumb">
        <a href="/">Home</a>
        <span aria-hidden> / </span>
        <span>Openings</span>
      </p>
      <h1>Chess openings</h1>
      <p className="opening-doc-lead">
        Each pack is a set of book lines. The page names the opening, the moves
        the lines share, how many lines there are, and whether you can train it
        now.
      </p>
      <OpeningGroup title="Open now" pages={open} />
      <OpeningGroup title="Coming soon" pages={soon} />
    </main>
  );
}

function OpeningGroup({ title, pages }: { title: string; pages: OpeningPage[] }) {
  if (pages.length === 0) return null;
  return (
    <section className="opening-doc-group" aria-labelledby={`openings-${title}`}>
      <h2 id={`openings-${title}`}>{title}</h2>
      <ul>
        {pages.map((page) => (
          <li key={page.packId}>
            <a href={page.path}>{page.displayName}</a>
            <span>{` ${page.side}. ${page.lineCount} ${page.lineCount === 1 ? "line" : "lines"}. ${page.accessLabel}.`}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function OpeningArticle({ page }: { page: OpeningPage }) {
  return (
    <main className="opening-doc" data-opening={page.packId} data-opening-access={page.access.kind}>
      <p className="opening-doc-crumb">
        <a href="/">Home</a>
        <span aria-hidden> / </span>
        <a href="/openings">Openings</a>
        <span aria-hidden> / </span>
        <span>{page.displayName}</span>
      </p>
      <h1>{page.displayName}</h1>
      <p className="opening-doc-facts">
        {`${page.side}. ${page.eco}. ${page.lineCount} ${page.lineCount === 1 ? "line" : "lines"}. ${page.accessSentence}`}
      </p>
      {page.startingMoves ? (
        <section aria-labelledby="opening-start">
          <h2 id="opening-start">Starting moves</h2>
          <p data-opening-moves>{page.startingMoves}</p>
        </section>
      ) : null}
      {page.learn ? (
        <section aria-labelledby="opening-learn">
          <h2 id="opening-learn">What you learn</h2>
          <p>{page.learn}</p>
        </section>
      ) : null}
      <p>{TRAIN}</p>
      <section aria-labelledby="opening-lines">
        <h2 id="opening-lines">Lines</h2>
        <ol>
          {page.lines.map((line) => (
            <li key={line.id} data-opening-line={line.id}>
              <strong>{line.name}</strong>
              {line.moves ? <div>{line.moves}</div> : null}
              {line.note ? <p>{line.note}</p> : null}
            </li>
          ))}
        </ol>
      </section>
      <p className="opening-doc-cta-row">
        <a className="opening-doc-cta" href={page.trainerHref} data-opening-cta>
          {page.ctaLabel}
        </a>
      </p>
    </main>
  );
}
