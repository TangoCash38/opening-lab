import assert from "node:assert/strict";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import test from "node:test";
import { Chess } from "chess.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(join(root, "package.json"));
const src = (rel) => readFileSync(join(root, rel), "utf8");

async function loadDaily(t) {
  const ts = require("typescript");
  const dir = join(root, "scripts", ".generated-daily-puzzle");
  mkdirSync(join(dir, "data"), { recursive: true });
  mkdirSync(join(dir, "lib"), { recursive: true });
  const opts = {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  };
  writeFileSync(
    join(dir, "data", "daily-puzzles.mjs"),
    ts.transpileModule(src("src/data/daily-puzzles.ts"), opts).outputText,
  );
  const lib = ts
    .transpileModule(src("src/lib/daily-puzzle.ts"), opts)
    .outputText.replace("@/data/daily-puzzles", "../data/daily-puzzles.mjs");
  writeFileSync(join(dir, "lib", "daily-puzzle.mjs"), lib);
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const mod = await import(pathToFileURL(join(dir, "lib", "daily-puzzle.mjs")).href);
  const data = await import(pathToFileURL(join(dir, "data", "daily-puzzles.mjs")).href);
  return { mod, puzzles: data.DAILY_PUZZLES };
}

test("the daily set covers at least 90 days and every puzzle is sound", async (t) => {
  const { mod, puzzles } = await loadDaily(t);
  assert.ok(puzzles.length >= 90, `only ${puzzles.length} puzzles`);
  const ids = new Set();
  for (const puzzle of puzzles) {
    assert.ok(!ids.has(puzzle.id), `duplicate ${puzzle.id}`);
    ids.add(puzzle.id);
    assert.ok(
      puzzle.rating >= 1000 && puzzle.rating <= 1800,
      `${puzzle.id} rating ${puzzle.rating}`,
    );
    const { error } = mod.validateDailyPuzzle(puzzle);
    assert.equal(error, null, `${puzzle.id}: ${error}`);

    // Independent replay with chess.js, checking the recorded side to move.
    const game = new Chess(puzzle.fen);
    assert.equal(game.turn(), puzzle.side, puzzle.id);
    for (const uci of puzzle.solution) {
      const played = game.move({
        from: uci.slice(0, 2),
        to: uci.slice(2, 4),
        promotion: uci.length === 5 ? uci[4] : undefined,
      });
      assert.ok(played, `${puzzle.id} illegal ${uci}`);
    }
    assert.equal(
      game.turn() === "w" ? "b" : "w",
      puzzle.side,
      `${puzzle.id} ends on a solver move`,
    );
  }
});

test("validation rejects broken puzzles", async (t) => {
  const { mod, puzzles } = await loadDaily(t);
  const good = puzzles[0];
  assert.equal(mod.validateDailyPuzzle(good).error, null);
  assert.equal(
    mod.validateDailyPuzzle({ ...good, side: good.side === "w" ? "b" : "w" }).error,
    "side",
  );
  assert.equal(mod.validateDailyPuzzle({ ...good, fen: "not a fen" }).error, "fen");
  const bad = [...good.solution];
  bad[0] = "a1a1";
  assert.match(mod.validateDailyPuzzle({ ...good, solution: bad }).error, /illegal|uci/);
  assert.equal(
    mod.validateDailyPuzzle({ ...good, solution: good.solution.slice(0, good.solution.length - 1) })
      .error,
    "length",
  );
});

test("UK date decides the puzzle and changes at UK midnight", async (t) => {
  const { mod, puzzles } = await loadDaily(t);
  // Winter: UK is on GMT.
  assert.equal(mod.londonDateKey(new Date("2027-01-01T23:59:59Z")), "2027-01-01");
  assert.equal(mod.londonDateKey(new Date("2027-01-02T00:00:00Z")), "2027-01-02");
  // Summer: UK is on BST, so midnight UK is 23:00 UTC the day before.
  assert.equal(mod.londonDateKey(new Date("2027-06-30T22:59:59Z")), "2027-06-30");
  assert.equal(mod.londonDateKey(new Date("2027-06-30T23:00:00Z")), "2027-07-01");

  assert.equal(mod.puzzleIndexForDate("2027-01-01", puzzles.length), 0);
  assert.equal(mod.puzzleIndexForDate("2027-01-02", puzzles.length), 1);
  // Same date, same puzzle, every time.
  assert.equal(
    mod.puzzleForDate("2027-03-15", puzzles).id,
    mod.puzzleForDate("2027-03-15", puzzles).id,
  );
  // Consecutive days get different puzzles, and the set wraps after its length.
  const seen = new Set();
  for (let i = 0; i < puzzles.length; i++) {
    const d = new Date(Date.UTC(2027, 0, 1 + i)).toISOString().slice(0, 10);
    seen.add(mod.puzzleForDate(d, puzzles).id);
  }
  assert.equal(seen.size, puzzles.length);
  const wrap = new Date(Date.UTC(2027, 0, 1 + puzzles.length)).toISOString().slice(0, 10);
  assert.equal(mod.puzzleForDate(wrap, puzzles).id, puzzles[0].id);
  // Dates before the epoch still map inside the set.
  const before = mod.puzzleIndexForDate("2026-12-31", puzzles.length);
  assert.equal(before, puzzles.length - 1);
  // Across the spring clock change the index still advances by one per UK day.
  const a = mod.puzzleIndexForDate(
    mod.londonDateKey(new Date("2027-03-28T12:00:00Z")),
    puzzles.length,
  );
  const b = mod.puzzleIndexForDate(
    mod.londonDateKey(new Date("2027-03-29T12:00:00Z")),
    puzzles.length,
  );
  assert.equal((b - a + puzzles.length) % puzzles.length, 1);
});

test("streak grows on consecutive days, resets after a gap, and ignores repeat solves", async (t) => {
  const { mod } = await loadDaily(t);
  let rec = { ...mod.EMPTY_RECORD };
  rec = mod.recordSolve(rec, "2027-01-01");
  assert.equal(rec.streak, 1);
  assert.equal(mod.recordSolve(rec, "2027-01-01"), rec);
  rec = mod.recordSolve(rec, "2027-01-02");
  rec = mod.recordSolve(rec, "2027-01-03");
  assert.equal(rec.streak, 3);
  assert.equal(mod.currentStreak(rec, "2027-01-03"), 3);
  assert.equal(mod.currentStreak(rec, "2027-01-04"), 3);
  assert.equal(mod.currentStreak(rec, "2027-01-05"), 0);
  assert.equal(mod.solvedOn(rec, "2027-01-03"), true);
  assert.equal(mod.solvedOn(rec, "2027-01-04"), false);
  rec = mod.recordSolve(rec, "2027-01-06");
  assert.equal(rec.streak, 1);
  assert.equal(rec.best, 3);
  // Month and year boundaries count as consecutive.
  let edge = mod.recordSolve({ ...mod.EMPTY_RECORD }, "2027-12-31");
  edge = mod.recordSolve(edge, "2028-01-01");
  assert.equal(edge.streak, 2);
  assert.deepEqual(mod.parseRecord("garbage"), mod.EMPTY_RECORD);
  assert.deepEqual(mod.parseRecord(JSON.stringify(rec)), rec);
});

test("daily puzzle is free, on its own route, linked from home, with Home and no Play on", () => {
  const view = src("src/components/opening-lab/daily-puzzle.tsx");
  const route = src("src/routes/puzzle.tsx");
  const landing = src("src/components/opening-lab/home-intro.tsx");
  assert.match(route, /createFileRoute\("\/puzzle"\)/);
  assert.match(view, /<HomeButton\b/);
  assert.match(view, /Not quite, try again/);
  assert.match(view, /Puzzle from the Lichess database/);
  assert.doesNotMatch(view, /Play on|playOn|play-on/i);
  assert.doesNotMatch(view, /unlock|paywall|Buy all|price/i);
  assert.match(landing, /data-daily-puzzle-entry/);
  assert.match(landing, /to="\/puzzle"/);
  const daily = landing.indexOf("data-daily-puzzle-entry");
  const memory = landing.indexOf("data-landing-square-memory");
  assert.ok(daily >= 0 && daily < memory, "daily puzzle card sits above the other game cards");
  assert.equal(landing.indexOf("data-landing-puzzle"), -1);
});
