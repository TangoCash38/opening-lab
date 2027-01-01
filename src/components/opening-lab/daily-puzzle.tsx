import { useCallback, useEffect, useRef, useState } from "react";
import { Chess, type Move, type Square } from "chess.js";
import { HomeButton } from "@/components/opening-lab/home-button";
import { useT } from "@/lib/i18n";
import {
  currentStreak,
  londonDateKey,
  puzzleForDate,
  readRecord,
  recordSolve,
  solvedOn,
  uciOf,
  writeRecord,
  type DailyPuzzleRecord,
  EMPTY_RECORD,
} from "@/lib/daily-puzzle";
import type { DailyPuzzle } from "@/data/daily-puzzles";
import { soundBad, soundMove, soundWin } from "@/lib/sounds";
import { ChessBoard } from "./chess-board";

const REPLY_MS = 450;
const WRONG_MS = 900;

type Status = "play" | "wrong" | "solved";

function applyUci(game: Chess, uci: string): Move | null {
  try {
    return game.move({
      from: uci.slice(0, 2),
      to: uci.slice(2, 4),
      promotion: uci.length === 5 ? uci[4] : undefined,
    });
  } catch {
    return null;
  }
}

/** Plays the solution up to `plies` and returns the game. */
function replay(puzzle: DailyPuzzle, plies: number): Chess {
  const game = new Chess(puzzle.fen);
  for (let i = 0; i < plies && i < puzzle.solution.length; i++) {
    applyUci(game, puzzle.solution[i]!);
  }
  return game;
}

function lastMoveOf(puzzle: DailyPuzzle, plies: number) {
  if (plies <= 0) return null;
  const uci = puzzle.solution[plies - 1]!;
  return { from: uci.slice(0, 2) as Square, to: uci.slice(2, 4) as Square };
}

function msUntilNextLondonMidnight(): number {
  // Check the date key every so often rather than computing the offset exactly.
  return 30_000;
}

export function DailyPuzzleView() {
  const t = useT();
  const [today, setToday] = useState<string | null>(null);
  const [record, setRecord] = useState<DailyPuzzleRecord>(EMPTY_RECORD);

  useEffect(() => {
    setToday(londonDateKey());
    setRecord(readRecord(window.localStorage));
    const id = window.setInterval(() => {
      const key = londonDateKey();
      setToday((prev) => (prev === key ? prev : key));
    }, msUntilNextLondonMidnight());
    return () => window.clearInterval(id);
  }, []);

  const onSolved = useCallback((key: string) => {
    setRecord((prev) => {
      const next = recordSolve(prev, key);
      if (next !== prev) writeRecord(window.localStorage, next);
      return next;
    });
  }, []);

  const puzzle = today ? puzzleForDate(today) : null;

  return (
    <main className="daily-puzzle" data-daily-puzzle-page>
      <div className="daily-puzzle-inner">
        <header className="daily-puzzle-bar">
          <HomeButton className="home-page-button" data-daily-puzzle-home />
        </header>
        <p className="daily-puzzle-kicker">{t("Free")}</p>
        <h1 className="daily-puzzle-title">{t("Daily puzzle")}</h1>
        {puzzle && today ? (
          <DailyPuzzleRound
            key={today}
            puzzle={puzzle}
            today={today}
            record={record}
            onSolved={onSolved}
          />
        ) : (
          <div className="daily-puzzle-placeholder" aria-hidden />
        )}
        <p className="daily-puzzle-credit">
          {t("Puzzle from the Lichess database")}
          {puzzle ? (
            <>
              {" · "}
              <a
                href={`https://lichess.org/training/${puzzle.id}`}
                target="_blank"
                rel="noopener noreferrer"
                data-daily-puzzle-source
              >
                {puzzle.id}
              </a>
            </>
          ) : null}
        </p>
      </div>
    </main>
  );
}

function DailyPuzzleRound({
  puzzle,
  today,
  record,
  onSolved,
}: {
  puzzle: DailyPuzzle;
  today: string;
  record: DailyPuzzleRecord;
  onSolved: (key: string) => void;
}) {
  const t = useT();
  const alreadySolved = solvedOn(record, today);
  const total = puzzle.solution.length;
  const gameRef = useRef<Chess>(alreadySolved ? replay(puzzle, total) : new Chess(puzzle.fen));
  const stepRef = useRef(alreadySolved ? total : 0);
  const lastGoodRef = useRef<{ from: Square; to: Square } | null>(
    alreadySolved ? lastMoveOf(puzzle, total) : null,
  );
  const timer = useRef<number | null>(null);
  const [, bump] = useState(0);
  const [selected, setSelected] = useState<Square | null>(null);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(
    lastGoodRef.current,
  );
  const [wrongUntil, setWrongUntil] = useState<Square | null>(null);
  const [status, setStatus] = useState<Status>(alreadySolved ? "solved" : "play");
  const [busy, setBusy] = useState(false);
  const [mistakes, setMistakes] = useState(0);

  const setStep = (next: number) => {
    stepRef.current = next;
  };

  useEffect(() => {
    return () => {
      if (timer.current != null) window.clearTimeout(timer.current);
    };
  }, []);

  // A solve recorded earlier today (for example before a reload) shows the finished board.
  useEffect(() => {
    if (alreadySolved && status !== "solved") {
      gameRef.current = replay(puzzle, total);
      setStep(total);
      lastGoodRef.current = lastMoveOf(puzzle, total);
      setLastMove(lastGoodRef.current);
      setStatus("solved");
      bump((n) => n + 1);
    }
  }, [alreadySolved, status, puzzle, total]);

  const clearTimer = () => {
    if (timer.current != null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  };

  const finish = () => {
    setStatus("solved");
    setBusy(false);
    soundWin();
    onSolved(today);
  };

  const accept = (played: Move) => {
    const at = stepRef.current;
    setSelected(null);
    setWrongUntil(null);
    setStatus("play");
    const mark = { from: played.from, to: played.to };
    setLastMove(mark);
    lastGoodRef.current = mark;
    bump((n) => n + 1);

    if (at + 1 >= total) {
      setStep(at + 1);
      finish();
      return;
    }

    soundMove();
    setStep(at + 1);
    setBusy(true);
    clearTimer();
    timer.current = window.setTimeout(() => {
      timer.current = null;
      const replyUci = puzzle.solution[at + 1]!;
      const reply = applyUci(gameRef.current, replyUci);
      if (reply) {
        soundMove();
        const replyMark = { from: reply.from, to: reply.to };
        setLastMove(replyMark);
        lastGoodRef.current = replyMark;
      }
      setStep(at + 2);
      // A reply that ends the game still leaves the puzzle solved only by the solver's moves,
      // and solutions always end on a solver move, so play continues.
      setBusy(false);
      bump((n) => n + 1);
    }, REPLY_MS);
  };

  const reject = (played: Move) => {
    soundBad();
    setSelected(null);
    setWrongUntil(played.to);
    setLastMove({ from: played.from, to: played.to });
    setStatus("wrong");
    setMistakes((n) => n + 1);
    setBusy(true);
    bump((n) => n + 1);
    clearTimer();
    timer.current = window.setTimeout(() => {
      timer.current = null;
      gameRef.current.undo();
      setWrongUntil(null);
      setLastMove(lastGoodRef.current);
      setBusy(false);
      bump((n) => n + 1);
    }, WRONG_MS);
  };

  const tryMove = (from: Square, to: Square) => {
    if (busy || status === "solved") return;
    const at = stepRef.current;
    if (at % 2 !== 0) return;
    const expected = puzzle.solution[at];
    if (!expected) return;
    const game = gameRef.current;
    const candidates = game.moves({ square: from, verbose: true }).filter((move) => move.to === to);
    if (candidates.length === 0) return;
    const promotion = candidates.some((m) => m.promotion)
      ? (candidates.find((m) => m.promotion === "q")?.promotion ?? candidates[0]!.promotion)
      : undefined;
    const played = game.move({ from, to, promotion });
    if (!played) return;
    if (uciOf(played) === expected) {
      accept(played);
      return;
    }
    reject(played);
  };

  const onSquare = (sq: Square) => {
    if (busy || status === "solved") return;
    const game = gameRef.current;
    const piece = game.get(sq);

    if (selected) {
      if (selected === sq) {
        setSelected(null);
        return;
      }
      const legal = game.moves({ square: selected, verbose: true }).some((move) => move.to === sq);
      if (legal) {
        tryMove(selected, sq);
        return;
      }
      if (piece && piece.color === game.turn()) {
        setSelected(sq);
        return;
      }
      setSelected(null);
      return;
    }

    if (piece && piece.color === game.turn() && piece.color === puzzle.side) {
      setSelected(sq);
    }
  };

  const sideLabel = puzzle.side === "w" ? t("White to move") : t("Black to move");
  const solverMoves = Math.ceil(total / 2);
  const streak = currentStreak(record, today);
  const dateLabel = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(`${today}T12:00:00Z`));

  return (
    <>
      <p className="daily-puzzle-date" data-daily-puzzle-date>
        {dateLabel}
      </p>
      <p className="daily-puzzle-prompt" data-daily-puzzle-prompt>
        {status === "solved"
          ? t("Today's puzzle is solved.")
          : solverMoves > 1
            ? `${sideLabel}. ${t("Find the best moves.")}`
            : `${sideLabel}. ${t("Find the best move.")}`}
      </p>

      <div className="daily-puzzle-board">
        <div className="daily-puzzle-board-frame">
          <div className="px-2 pb-3 pt-2">
            <ChessBoard
              game={gameRef.current}
              flip={puzzle.side === "b"}
              selected={selected}
              wrongUntil={wrongUntil}
              expected={null}
              showHints={false}
              lastMove={lastMove}
              slide={null}
              onSquare={onSquare}
              onPlay={tryMove}
              interactive={!busy && status !== "solved"}
            />
          </div>
        </div>

        <div className="daily-puzzle-feedback" aria-live="polite">
          {status === "wrong" ? (
            <p className="daily-puzzle-wrong" role="status" data-daily-puzzle-status="wrong">
              {t("Not quite, try again")}
            </p>
          ) : null}

          {status === "solved" ? (
            <div className="daily-puzzle-solved" role="status" data-daily-puzzle-status="solved">
              <p className="daily-puzzle-solved-title">
                {mistakes === 0 ? t("Solved. Nicely found.") : t("Solved.")}
              </p>
              <p className="daily-puzzle-streak" data-daily-puzzle-streak={streak}>
                {streak === 1 ? t("Streak: 1 day") : t("Streak: {count} days", { count: streak })}
              </p>
              <p className="daily-puzzle-next">{t("A new puzzle arrives at midnight, UK time.")}</p>
            </div>
          ) : null}

          {status !== "solved" && streak > 0 ? (
            <p className="daily-puzzle-streak-live" data-daily-puzzle-streak={streak}>
              {streak === 1 ? t("Streak: 1 day") : t("Streak: {count} days", { count: streak })}
            </p>
          ) : null}
        </div>
      </div>
    </>
  );
}
