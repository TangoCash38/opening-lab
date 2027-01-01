import { Chess } from "chess.js";
import { DAILY_PUZZLES, type DailyPuzzle } from "@/data/daily-puzzles";

/**
 * Daily puzzle: one position a day, the same for everyone, changing at
 * midnight UK time (Europe/London). Free, with no paywall.
 */

/** Day 0 of the rotation. */
export const DAILY_PUZZLE_EPOCH = "2027-01-01";

export const DAILY_PUZZLE_STORE_KEY = "opening-lab-daily-puzzle-v1";

const DAY_MS = 86_400_000;

/** Calendar date in the UK, as YYYY-MM-DD. */
export function londonDateKey(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

function dayIndex(key: string): number {
  const [y, m, d] = key.split("-").map(Number);
  return Math.round(Date.UTC(y!, (m ?? 1) - 1, d ?? 1) / DAY_MS);
}

/** Whole days from one UK date key to another. */
export function daysBetween(from: string, to: string): number {
  return dayIndex(to) - dayIndex(from);
}

export function previousDateKey(key: string): string {
  const date = new Date((dayIndex(key) - 1) * DAY_MS);
  return date.toISOString().slice(0, 10);
}

/** Which puzzle in the set belongs to a UK date. Deterministic, wraps around. */
export function puzzleIndexForDate(key: string, count: number = DAILY_PUZZLES.length): number {
  if (count <= 0) return 0;
  const offset = daysBetween(DAILY_PUZZLE_EPOCH, key);
  return ((offset % count) + count) % count;
}

export function puzzleForDate(
  key: string,
  puzzles: readonly DailyPuzzle[] = DAILY_PUZZLES,
): DailyPuzzle {
  return puzzles[puzzleIndexForDate(key, puzzles.length)]!;
}

export function uciOf(move: { from: string; to: string; promotion?: string }): string {
  return `${move.from}${move.to}${move.promotion ?? ""}`;
}

/**
 * Replays the solution from the puzzle position. Returns null when the puzzle
 * is sound: the FEN loads, the side to move matches, every move is legal, the
 * solution starts and ends on a solver move, and no solver move underpromotes
 * (the board promotes to a queen).
 */
export function validateDailyPuzzle(puzzle: DailyPuzzle): {
  error: string | null;
  finalFen: string | null;
} {
  let game: Chess;
  try {
    game = new Chess(puzzle.fen);
  } catch {
    return { error: "fen", finalFen: null };
  }
  if ((game.turn() === "w" ? "w" : "b") !== puzzle.side) return { error: "side", finalFen: null };
  if (puzzle.solution.length === 0 || puzzle.solution.length % 2 === 0) {
    return { error: "length", finalFen: null };
  }
  for (let i = 0; i < puzzle.solution.length; i++) {
    const uci = puzzle.solution[i]!;
    if (!/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(uci)) return { error: `uci:${uci}`, finalFen: null };
    const promotion = uci.length === 5 ? uci[4] : undefined;
    if (promotion && promotion !== "q") return { error: `underpromotion:${uci}`, finalFen: null };
    try {
      const played = game.move({
        from: uci.slice(0, 2),
        to: uci.slice(2, 4),
        promotion,
      });
      if (!played) return { error: `illegal:${uci}`, finalFen: null };
    } catch {
      return { error: `illegal:${uci}`, finalFen: null };
    }
  }
  return { error: null, finalFen: game.fen() };
}

export type DailyPuzzleRecord = {
  /** UK date of the last solve. */
  lastSolved: string | null;
  streak: number;
  best: number;
};

export const EMPTY_RECORD: DailyPuzzleRecord = { lastSolved: null, streak: 0, best: 0 };

export function parseRecord(raw: string | null): DailyPuzzleRecord {
  if (!raw) return { ...EMPTY_RECORD };
  try {
    const data = JSON.parse(raw) as Partial<DailyPuzzleRecord>;
    const lastSolved =
      typeof data.lastSolved === "string" && /^\d{4}-\d{2}-\d{2}$/.test(data.lastSolved)
        ? data.lastSolved
        : null;
    const streak = Number.isFinite(data.streak) ? Math.max(0, Math.floor(data.streak!)) : 0;
    const best = Number.isFinite(data.best) ? Math.max(0, Math.floor(data.best!)) : 0;
    return { lastSolved, streak, best: Math.max(best, streak) };
  } catch {
    return { ...EMPTY_RECORD };
  }
}

/** The streak still alive on `today`: solved today or yesterday, otherwise 0. */
export function currentStreak(record: DailyPuzzleRecord, today: string): number {
  if (!record.lastSolved) return 0;
  const gap = daysBetween(record.lastSolved, today);
  return gap === 0 || gap === 1 ? record.streak : 0;
}

export function solvedOn(record: DailyPuzzleRecord, today: string): boolean {
  return record.lastSolved === today;
}

/** Record after solving the puzzle for `today`. Solving twice in a day changes nothing. */
export function recordSolve(record: DailyPuzzleRecord, today: string): DailyPuzzleRecord {
  if (record.lastSolved === today) return record;
  const continues = record.lastSolved != null && daysBetween(record.lastSolved, today) === 1;
  const streak = continues ? record.streak + 1 : 1;
  return { lastSolved: today, streak, best: Math.max(record.best, streak) };
}

export function readRecord(
  storage: Pick<Storage, "getItem"> | null | undefined,
): DailyPuzzleRecord {
  try {
    return parseRecord(storage?.getItem(DAILY_PUZZLE_STORE_KEY) ?? null);
  } catch {
    return { ...EMPTY_RECORD };
  }
}

export function writeRecord(
  storage: Pick<Storage, "setItem"> | null | undefined,
  record: DailyPuzzleRecord,
): void {
  try {
    storage?.setItem(DAILY_PUZZLE_STORE_KEY, JSON.stringify(record));
  } catch {
    /* Private mode or blocked storage: the streak simply is not kept. */
  }
}
