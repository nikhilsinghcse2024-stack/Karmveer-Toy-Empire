import {
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ToyIllustration } from "../components/ToyIllustrations";
import { useMotionPreferences } from "../hooks/useMotionPreferences";
import { SITE_CONFIG, buildWhatsAppUrl } from "../data/site";
import { trackEvent } from "../lib/analytics";
import { playTone } from "../lib/sound";
import type { ToyIllustrationKind } from "../types";

type Difficulty = 8 | 12 | 16;
type MatchState = "START" | "PLAYING" | "PAUSED" | "WON";

interface MemoryCard {
  uid: number;
  pairKey: ToyIllustrationKind;
  label: string;
  flipped: boolean;
  matched: boolean;
}

const ALL_PAIRS: Array<{ key: ToyIllustrationKind; label: string }> = [
  { key: "car", label: "RC Car" },
  { key: "teddy", label: "Teddy" },
  { key: "drone", label: "Drone" },
  { key: "jcb", label: "JCB" },
  { key: "rocket", label: "Rocket" },
  { key: "diecast", label: "Diecast" },
  { key: "hoverboard", label: "Hoverboard" },
  { key: "blocks", label: "Blocks" },
];

const BEST_MOVES_PREFIX = "kte_toy_match_best_v1_";

function readBestMoves(diff: Difficulty): number | null {
  try {
    const raw = window.localStorage.getItem(`${BEST_MOVES_PREFIX}${diff}`);
    if (!raw) return null;
    const n = Number.parseInt(raw, 10);
    return Number.isFinite(n) && n > 0 ? n : null;
  } catch {
    return null;
  }
}

function saveBestMoves(diff: Difficulty, moves: number): void {
  try {
    window.localStorage.setItem(`${BEST_MOVES_PREFIX}${diff}`, String(moves));
  } catch {
    // Ignore storage errors silently
  }
}

function createDeck(count: Difficulty): MemoryCard[] {
  const pairsNeeded = count / 2;
  const chosen = ALL_PAIRS.slice(0, pairsNeeded);
  const doubled = [...chosen, ...chosen].map((item, idx) => ({
    uid: idx + 1,
    pairKey: item.key,
    label: item.label,
    flipped: false,
    matched: false,
  }));
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = doubled[i];
    doubled[i] = doubled[j];
    doubled[j] = tmp;
  }
  return doubled;
}

export function ToyMatchGame() {
  const { prefersReducedMotion } = useMotionPreferences();
  const [difficulty, setDifficulty] = useState<Difficulty>(12);
  const [gameState, setGameState] = useState<MatchState>("START");
  const [cards, setCards] = useState<MemoryCard[]>(() => createDeck(12));
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [bestMoves, setBestMoves] = useState<number | null>(() =>
    typeof window === "undefined" ? null : readBestMoves(12)
  );

  const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lockRef = useRef(false);

  useEffect(() => {
    setBestMoves(readBestMoves(difficulty));
  }, [difficulty]);

  // Pause automatically on tab hide or offscreen
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && gameState === "PLAYING") {
        setGameState("PAUSED");
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const node = containerRef.current;
    let observer: IntersectionObserver | null = null;
    if (node && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0] && !entries[0].isIntersecting && gameState === "PLAYING") {
            setGameState("PAUSED");
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(node);
    }

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, [gameState]);

  // Timer tick
  useEffect(() => {
    if (gameState !== "PLAYING") return;
    const timer = window.setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [gameState]);

  // Canvas Confetti burst on victory
  useEffect(() => {
    if (gameState !== "WON" || prefersReducedMotion) return;
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.parentElement?.clientWidth || 420;
    const h = canvas.parentElement?.clientHeight || 340;
    canvas.width = w;
    canvas.height = h;

    const colors = ["#FFC83D", "#FF6B57", "#5CC3E8", "#7DD3B0", "#FFF9F0"];
    const pieces = Array.from({ length: 48 }, () => ({
      x: w / 2 + (Math.random() - 0.5) * 80,
      y: h / 2,
      vx: (Math.random() - 0.5) * 320,
      vy: -140 - Math.random() * 200,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI,
      vRot: (Math.random() - 0.5) * 6,
    }));

    let rafId = 0;
    let last = performance.now();
    let elapsed = 0;

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;
      ctx.clearRect(0, 0, w, h);

      for (const p of pieces) {
        p.vy += 420 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vRot * dt;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }

      if (elapsed < 2.2) {
        rafId = requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [gameState, prefersReducedMotion]);

  const startGame = useCallback(
    (diff: Difficulty = difficulty) => {
      lockRef.current = false;
      setDifficulty(diff);
      setCards(createDeck(diff));
      setSelectedIds([]);
      setMoves(0);
      setSeconds(0);
      setGameState("PLAYING");
      trackEvent("game_start", { game: "toy_match", cards: diff });
    },
    [difficulty]
  );

  const handleCardClick = (uid: number) => {
    if (gameState !== "PLAYING" || lockRef.current) return;
    const clicked = cards.find((c) => c.uid === uid);
    if (!clicked || clicked.flipped || clicked.matched) return;

    playTone("flip", soundOn);

    const updatedCards = cards.map((c) => (c.uid === uid ? { ...c, flipped: true } : c));
    const nextSelected = [...selectedIds, uid];
    setCards(updatedCards);
    setSelectedIds(nextSelected);

    if (nextSelected.length === 2) {
      lockRef.current = true;
      const nextMoves = moves + 1;
      setMoves(nextMoves);

      const first = updatedCards.find((c) => c.uid === nextSelected[0]);
      const second = updatedCards.find((c) => c.uid === nextSelected[1]);

      if (first && second && first.pairKey === second.pairKey) {
        window.setTimeout(() => {
          playTone("match", soundOn);
          setCards((prev) => {
            const matchedDeck = prev.map((c) =>
              c.uid === first.uid || c.uid === second.uid ? { ...c, matched: true } : c
            );
            const allDone = matchedDeck.every((c) => c.matched);
            if (allDone) {
              playTone("win", soundOn);
              setGameState("WON");
              const currentBest = readBestMoves(difficulty);
              if (currentBest === null || nextMoves < currentBest) {
                saveBestMoves(difficulty, nextMoves);
                setBestMoves(nextMoves);
              }
              trackEvent("game_complete", {
                game: "toy_match",
                moves: nextMoves,
                seconds,
              });
            }
            return matchedDeck;
          });
          setSelectedIds([]);
          lockRef.current = false;
        }, 280);
      } else {
        window.setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.uid === nextSelected[0] || c.uid === nextSelected[1]
                ? { ...c, flipped: false }
                : c
            )
          );
          setSelectedIds([]);
          lockRef.current = false;
        }, 680);
      }
    }
  };

  const gridColsClass =
    difficulty === 8 ? "grid-cols-4" : difficulty === 12 ? "grid-cols-3 sm:grid-cols-4" : "grid-cols-4";

  const shareMessage = `I matched all ${difficulty} cards in ${moves} moves (${seconds}s) on Toy Match at ${SITE_CONFIG.brandName}! Can you beat me? ${SITE_CONFIG.siteUrl}`;

  return (
    <div ref={containerRef} className="rounded-[28px] border border-[#151A3D]/12 bg-white p-4 sm:p-6">
      {/* Top HUD */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 text-sm font-bold text-[#151A3D]">
          <span className="tabular-nums">Moves: {moves}</span>
          <span aria-hidden="true" className="text-[#151A3D]/25">
            ·
          </span>
          <span className="tabular-nums">Time: {seconds}s</span>
          <span aria-hidden="true" className="text-[#151A3D]/25">
            ·
          </span>
          <span className="inline-flex items-center gap-1 text-[#5A5F7A] tabular-nums">
            <Trophy className="h-4 w-4 text-[#FFC83D]" aria-hidden="true" />
            Best: {bestMoves ? `${bestMoves} moves` : "—"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            aria-label={soundOn ? "Mute game sound" : "Turn game sound on"}
            aria-pressed={soundOn}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#151A3D]/15 px-3 text-xs font-bold text-[#151A3D] hover:bg-[#F4EFE6] cursor-pointer"
          >
            {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            <span>{soundOn ? "Sound On" : "Sound Off"}</span>
          </button>

          {(gameState === "PLAYING" || gameState === "PAUSED") && (
            <button
              type="button"
              onClick={() => setGameState((s) => (s === "PLAYING" ? "PAUSED" : "PLAYING"))}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#151A3D]/15 px-3 text-xs font-bold text-[#151A3D] hover:bg-[#F4EFE6] cursor-pointer"
            >
              {gameState === "PAUSED" ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              <span>{gameState === "PAUSED" ? "Resume" : "Pause"}</span>
            </button>
          )}
        </div>
      </div>

      {/* Difficulty Selector */}
      <div className="mb-4 flex items-center gap-2">
        {([8, 12, 16] as Difficulty[]).map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => startGame(level)}
            className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              difficulty === level
                ? "bg-[#151A3D] text-[#FFF9F0]"
                : "bg-[#F4EFE6] text-[#151A3D] hover:bg-[#FFC83D]/40"
            }`}
          >
            {level} Cards
          </button>
        ))}
      </div>

      {/* Board */}
      <div className="relative overflow-hidden rounded-[22px] bg-[#F4EFE6] p-3 sm:p-4 min-h-[320px]">
        <div className={`grid gap-2.5 sm:gap-3 ${gridColsClass}`}>
          {cards.map((card) => {
            const revealed = card.flipped || card.matched;
            return (
              <button
                key={card.uid}
                type="button"
                disabled={gameState !== "PLAYING" || revealed}
                onClick={() => handleCardClick(card.uid)}
                aria-label={revealed ? card.label : `Flip card ${card.uid}`}
                className={`group relative flex aspect-square min-h-[68px] flex-col items-center justify-center rounded-2xl border p-2 transition-all cursor-pointer ${
                  prefersReducedMotion ? "duration-100" : "duration-200"
                } ${
                  card.matched
                    ? "border-[#7DD3B0] bg-[#E5F7F0] scale-[0.98]"
                    : revealed
                      ? "border-[#FFC83D] bg-white shadow-sm"
                      : "border-[#151A3D]/12 bg-[#151A3D] text-[#FFC83D] hover:bg-[#1f2654]"
                }`}
              >
                {revealed ? (
                  <>
                    <ToyIllustration kind={card.pairKey} className="h-11 w-14 sm:h-14 sm:w-16" />
                    <span className="mt-0.5 text-[10px] sm:text-xs font-bold text-[#151A3D] truncate max-w-full">
                      {card.label}
                    </span>
                  </>
                ) : (
                  <span className="font-display text-lg sm:text-xl font-extrabold text-[#FFC83D]">
                    ?
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Confetti Canvas */}
        <canvas
          ref={confettiCanvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {gameState === "START" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#151A3D]/88 p-6 text-center text-[#FFF9F0]">
            <h3 className="font-display text-2xl sm:text-3xl font-bold">Toy Match</h3>
            <p className="mt-2 max-w-md text-sm text-[#FFF9F0]/80">
              Flip two cards at a time to pair cars, teddies, drones, JCBs, and rockets in as few
              moves as possible.
            </p>
            <button
              type="button"
              onClick={() => startGame(difficulty)}
              className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-[#FFC83D] px-7 py-3 text-base font-bold text-[#151A3D] hover:bg-[#f7bd26] cursor-pointer"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              Start Game
            </button>
          </div>
        )}

        {gameState === "PAUSED" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#151A3D]/82 p-6 text-center text-[#FFF9F0]">
            <p className="font-display text-2xl font-bold">Game Paused</p>
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={() => setGameState("PLAYING")}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#FFC83D] px-6 py-2.5 text-sm font-bold text-[#151A3D] cursor-pointer"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                Resume
              </button>
              <button
                type="button"
                onClick={() => startGame(difficulty)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-white/25 px-5 py-2.5 text-sm font-bold text-[#FFF9F0] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Restart
              </button>
            </div>
          </div>
        )}

        {gameState === "WON" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#151A3D]/92 p-5 text-center text-[#FFF9F0]">
            <p className="text-xs font-bold tracking-widest uppercase text-[#7DD3B0]">
              All Pairs Found!
            </p>
            <h3 className="mt-1 font-display text-3xl font-extrabold tabular-nums">
              {moves} Moves · {seconds}s
            </h3>
            {bestMoves && (
              <p className="mt-1 text-sm text-[#FFF9F0]/80 tabular-nums">
                Best on this device ({difficulty} cards): {bestMoves} moves
              </p>
            )}
            {SITE_CONFIG.flags.gameRewardEnabled && SITE_CONFIG.flags.gameRewardText && (
              <p className="mt-2 text-xs text-[#7DD3B0]">{SITE_CONFIG.flags.gameRewardText}</p>
            )}
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => startGame(difficulty)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#FFC83D] px-5 py-2.5 text-sm font-bold text-[#151A3D] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Play Again
              </button>
              <a
                href={buildWhatsAppUrl(shareMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { source: "toy_match_share" })}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#7DD3B0] px-5 py-2.5 text-sm font-bold text-[#151A3D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Share on WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
