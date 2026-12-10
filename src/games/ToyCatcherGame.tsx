import {
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useMotionPreferences } from "../hooks/useMotionPreferences";
import { SITE_CONFIG, buildWhatsAppUrl } from "../data/site";
import { trackEvent } from "../lib/analytics";
import { playTone } from "../lib/sound";

const BEST_SCORE_KEY = "kte_toy_catcher_best_v1";

type CatcherState = "START" | "PLAYING" | "PAUSED" | "GAME_OVER";

type FallingKind = "car" | "teddy" | "block" | "drone" | "balloon" | "golden" | "cloud" | "snail";

interface FallingItem {
  id: number;
  x: number;
  y: number;
  vy: number;
  radius: number;
  kind: FallingKind;
  rot: number;
  vRot: number;
}

function readBestScore(): number {
  try {
    const val = Number.parseInt(window.localStorage.getItem(BEST_SCORE_KEY) || "0", 10);
    return Number.isFinite(val) && val >= 0 ? val : 0;
  } catch {
    return 0;
  }
}

function saveBestScore(score: number): void {
  try {
    window.localStorage.setItem(BEST_SCORE_KEY, String(score));
  } catch {
    // Ignore storage errors silently
  }
}

function drawToyItem(ctx: CanvasRenderingContext2D, item: FallingItem) {
  ctx.save();
  ctx.translate(item.x, item.y);
  ctx.rotate(item.rot);

  switch (item.kind) {
    case "car": {
      ctx.fillStyle = "#FF6B57";
      ctx.beginPath();
      ctx.roundRect(-18, -8, 36, 16, 6);
      ctx.fill();
      ctx.fillStyle = "#5CC3E8";
      ctx.beginPath();
      ctx.roundRect(-10, -16, 20, 10, 4);
      ctx.fill();
      ctx.fillStyle = "#151A3D";
      ctx.beginPath();
      ctx.arc(-10, 9, 5, 0, Math.PI * 2);
      ctx.arc(10, 9, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "teddy": {
      ctx.fillStyle = "#E8B174";
      ctx.beginPath();
      ctx.arc(-11, -12, 6, 0, Math.PI * 2);
      ctx.arc(11, -12, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFF9F0";
      ctx.beginPath();
      ctx.ellipse(0, 4, 6, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#151A3D";
      ctx.beginPath();
      ctx.arc(-5, -3, 2, 0, Math.PI * 2);
      ctx.arc(5, -3, 2, 0, Math.PI * 2);
      ctx.arc(0, 2, 2.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "block": {
      ctx.fillStyle = "#5CC3E8";
      ctx.strokeStyle = "#151A3D";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-14, -14, 28, 28, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#FFC83D";
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "drone": {
      ctx.strokeStyle = "#151A3D";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-18, -4);
      ctx.lineTo(18, -4);
      ctx.stroke();
      ctx.fillStyle = "#7DD3B0";
      ctx.beginPath();
      ctx.roundRect(-10, -7, 20, 11, 5);
      ctx.fill();
      ctx.fillStyle = "#FFC83D";
      ctx.beginPath();
      ctx.ellipse(-16, -9, 9, 3, 0, 0, Math.PI * 2);
      ctx.ellipse(16, -9, 9, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "balloon": {
      ctx.fillStyle = "#7DD3B0";
      ctx.beginPath();
      ctx.ellipse(0, -3, 13, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#151A3D";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, 13);
      ctx.quadraticCurveTo(4, 19, -2, 24);
      ctx.stroke();
      break;
    }
    case "golden": {
      ctx.fillStyle = "#FFC83D";
      ctx.strokeStyle = "#FFF9F0";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const outerAngle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        const innerAngle = outerAngle + Math.PI / 5;
        const ox = Math.cos(outerAngle) * 19;
        const oy = Math.sin(outerAngle) * 19;
        const ix = Math.cos(innerAngle) * 9;
        const iy = Math.sin(innerAngle) * 9;
        if (i === 0) ctx.moveTo(ox, oy);
        else ctx.lineTo(ox, oy);
        ctx.lineTo(ix, iy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case "cloud": {
      ctx.fillStyle = "#9AA4C4";
      ctx.beginPath();
      ctx.arc(-9, 2, 10, 0, Math.PI * 2);
      ctx.arc(0, -4, 12, 0, Math.PI * 2);
      ctx.arc(10, 2, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#5CC3E8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-6, 14);
      ctx.lineTo(-8, 20);
      ctx.moveTo(2, 14);
      ctx.lineTo(0, 20);
      ctx.moveTo(9, 14);
      ctx.lineTo(7, 20);
      ctx.stroke();
      break;
    }
    case "snail": {
      ctx.fillStyle = "#A3B18A";
      ctx.beginPath();
      ctx.ellipse(0, 8, 16, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#D4A373";
      ctx.beginPath();
      ctx.arc(-2, -1, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#151A3D";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(-2, -1, 5, 0, Math.PI * 1.5);
      ctx.stroke();
      break;
    }
  }
  ctx.restore();
}

export function ToyCatcherGame() {
  const { prefersReducedMotion } = useMotionPreferences();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [gameState, setGameState] = useState<CatcherState>("START");
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [combo, setCombo] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() =>
    typeof window === "undefined" ? 0 : readBestScore()
  );
  const [soundOn, setSoundOn] = useState(false);

  const stateRef = useRef<CatcherState>("START");
  const soundRef = useRef(false);
  const bestRef = useRef(bestScore);
  const keysRef = useRef<{ left: boolean; right: boolean }>({ left: false, right: false });
  const simRef = useRef({
    chestX: 240,
    chestW: 94,
    items: [] as FallingItem[],
    nextId: 1,
    spawnTimer: 0,
    elapsed: 0,
    score: 0,
    lives: 3,
    combo: 0,
    flashMsg: "",
    flashTimer: 0,
  });

  useEffect(() => {
    soundRef.current = soundOn;
  }, [soundOn]);

  useEffect(() => {
    stateRef.current = gameState;
  }, [gameState]);

  const startGame = useCallback(() => {
    const canvas = canvasRef.current;
    const width = canvas ? canvas.clientWidth || 480 : 480;
    simRef.current = {
      chestX: width / 2,
      chestW: Math.min(98, Math.max(76, width * 0.2)),
      items: [],
      nextId: 1,
      spawnTimer: 0.35,
      elapsed: 0,
      score: 0,
      lives: 3,
      combo: 0,
      flashMsg: "",
      flashTimer: 0,
    };
    setScore(0);
    setLives(3);
    setCombo(0);
    setGameState("PLAYING");
    stateRef.current = "PLAYING";
    trackEvent("game_start", { game: "toy_catcher" });
  }, []);

  const togglePause = useCallback(() => {
    setGameState((prev) => {
      if (prev === "PLAYING") return "PAUSED";
      if (prev === "PAUSED") return "PLAYING";
      return prev;
    });
  }, []);

  // Pause on tab hide or scrolled off-screen
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && stateRef.current === "PLAYING") {
        setGameState("PAUSED");
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const node = containerRef.current;
    let observer: IntersectionObserver | null = null;
    if (node && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0] && !entries[0].isIntersecting && stateRef.current === "PLAYING") {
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
  }, []);

  // Keyboard controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (stateRef.current !== "PLAYING") return;
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        keysRef.current.left = true;
      }
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        keysRef.current.right = true;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        keysRef.current.left = false;
      }
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        keysRef.current.right = false;
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  // 60fps Canvas Loop (only ticks actively when state === 'PLAYING')
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = Math.min(400, Math.max(320, Math.round(w * 0.62)));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      simRef.current.chestX = Math.min(Math.max(simRef.current.chestX, 45), w - 45);
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    let lastTime = performance.now();

    const drawStaticBackdrop = (w: number, h: number) => {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#151A3D");
      grad.addColorStop(1, "#222B62");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Soft decorative stars
      ctx.fillStyle = "rgba(255, 249, 240, 0.14)";
      const stars = [
        [0.12, 0.16],
        [0.34, 0.28],
        [0.62, 0.14],
        [0.84, 0.25],
        [0.48, 0.42],
        [0.2, 0.52],
      ];
      stars.forEach(([sx, sy]) => {
        ctx.beginPath();
        ctx.arc(w * sx, h * sy, 2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Floor strip
      ctx.fillStyle = "#101430";
      ctx.fillRect(0, h - 22, w, 22);
    };

    const drawChest = (cx: number, cy: number, cw: number) => {
      const half = cw / 2;
      ctx.save();
      ctx.fillStyle = "#FFC83D";
      ctx.strokeStyle = "#FFF9F0";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(cx - half, cy, cw, 30, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#FF6B57";
      ctx.fillRect(cx - half + 6, cy + 8, cw - 12, 6);

      ctx.fillStyle = "#151A3D";
      ctx.beginPath();
      ctx.arc(cx, cy + 16, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const frame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const w = canvas.clientWidth || 480;
      const h = canvas.clientHeight || 360;
      const sim = simRef.current;

      drawStaticBackdrop(w, h);

      if (stateRef.current === "PLAYING") {
        sim.elapsed += dt;
        const moveSpeed = 380;
        if (keysRef.current.left) sim.chestX -= moveSpeed * dt;
        if (keysRef.current.right) sim.chestX += moveSpeed * dt;
        sim.chestX = Math.min(Math.max(sim.chestX, sim.chestW / 2 + 8), w - sim.chestW / 2 - 8);

        // Difficulty curve
        const speedFactor = 1 + Math.min(sim.elapsed / 35, 1.5);
        sim.spawnTimer -= dt;
        if (sim.spawnTimer <= 0) {
          const roll = Math.random();
          let kind: FallingKind = "car";
          if (roll < 0.1) kind = "golden";
          else if (roll < 0.25) kind = "cloud";
          else if (roll < 0.36) kind = "snail";
          else {
            const toys: FallingKind[] = ["car", "teddy", "block", "drone", "balloon"];
            kind = toys[Math.floor(Math.random() * toys.length)];
          }

          sim.items.push({
            id: sim.nextId++,
            x: 28 + Math.random() * Math.max(40, w - 56),
            y: -24,
            vy: (125 + Math.random() * 55) * speedFactor,
            radius: 18,
            kind,
            rot: 0,
            vRot: prefersReducedMotion ? 0 : (Math.random() - 0.5) * 1.6,
          });

          sim.spawnTimer = Math.max(0.42, 1.05 - sim.elapsed * 0.012);
        }

        const chestTop = h - 54;
        const chestHalf = sim.chestW / 2 + 8;
        const remaining: FallingItem[] = [];

        for (const item of sim.items) {
          item.y += item.vy * dt;
          item.rot += item.vRot * dt;

          const hitChest =
            item.y + item.radius >= chestTop &&
            item.y - item.radius <= chestTop + 32 &&
            Math.abs(item.x - sim.chestX) <= chestHalf;

          if (hitChest) {
            if (item.kind === "cloud" || item.kind === "snail") {
              sim.lives -= 1;
              sim.combo = 0;
              sim.flashMsg = item.kind === "cloud" ? "Oops! Rain cloud (-1 life)" : "Oops! Sleepy snail (-1 life)";
              sim.flashTimer = 1.0;
              playTone("oops", soundRef.current);
              setLives(sim.lives);
              setCombo(0);

              if (sim.lives <= 0) {
                stateRef.current = "GAME_OVER";
                setGameState("GAME_OVER");
                if (sim.score > bestRef.current) {
                  bestRef.current = sim.score;
                  setBestScore(sim.score);
                  saveBestScore(sim.score);
                }
                trackEvent("game_complete", { game: "toy_catcher", score: sim.score });
              }
            } else {
              sim.combo += 1;
              const mult = Math.min(4, 1 + Math.floor(sim.combo / 4));
              const basePts = item.kind === "golden" ? 25 : 10;
              sim.score += basePts * mult;
              sim.flashMsg =
                item.kind === "golden"
                  ? `Golden Toy! +${basePts * mult}`
                  : mult > 1
                    ? `+${basePts * mult} (${mult}x Combo)`
                    : `+${basePts}`;
              sim.flashTimer = 0.7;
              playTone(item.kind === "golden" ? "bonus" : "catch", soundRef.current);
              setScore(sim.score);
              setCombo(sim.combo);
              if (sim.score > bestRef.current) {
                bestRef.current = sim.score;
                setBestScore(sim.score);
                saveBestScore(sim.score);
              }
            }
            continue;
          }

          if (item.y < h + 30) {
            remaining.push(item);
          }
        }
        sim.items = remaining;
        if (sim.flashTimer > 0) sim.flashTimer -= dt;
      }

      // Draw falling items & chest
      for (const item of sim.items) {
        drawToyItem(ctx, item);
      }
      drawChest(sim.chestX, h - 54, sim.chestW);

      if (sim.flashTimer > 0 && sim.flashMsg) {
        ctx.fillStyle = "#FFC83D";
        ctx.font = "700 14px 'Nunito Sans', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(sim.flashMsg, w / 2, 34);
      }

      if (stateRef.current === "PLAYING") {
        rafId = requestAnimationFrame(frame);
      }
    };

    // Draw initial frame, and run loop while playing
    if (gameState === "PLAYING") {
      rafId = requestAnimationFrame(frame);
    } else {
      frame(performance.now());
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [gameState, prefersReducedMotion]);

  const handlePointerMove = (clientX: number) => {
    if (gameState !== "PLAYING" || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const w = rect.width;
    const half = simRef.current.chestW / 2 + 8;
    simRef.current.chestX = Math.min(Math.max(x, half), w - half);
  };

  const nudgeChest = (dir: -1 | 1) => {
    if (gameState !== "PLAYING" || !canvasRef.current) return;
    const w = canvasRef.current.clientWidth || 480;
    const half = simRef.current.chestW / 2 + 8;
    simRef.current.chestX = Math.min(
      Math.max(simRef.current.chestX + dir * 42, half),
      w - half
    );
  };

  const shareMessage = `I scored ${score} on Toy Catcher at ${SITE_CONFIG.brandName}! Can you beat me? ${SITE_CONFIG.siteUrl}`;

  return (
    <div ref={containerRef} className="rounded-[28px] border border-[#151A3D]/12 bg-white p-4 sm:p-6">
      {/* HUD Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-sm font-bold text-[#151A3D]">
          <span className="tabular-nums">Score: {score}</span>
          <span aria-hidden="true" className="text-[#151A3D]/25">
            ·
          </span>
          <span className="inline-flex items-center gap-1" aria-label={`Lives remaining: ${lives}`}>
            {[0, 1, 2].map((idx) => (
              <Heart
                key={idx}
                className={`h-4 w-4 ${
                  idx < lives ? "fill-[#FF6B57] text-[#FF6B57]" : "text-[#151A3D]/20"
                }`}
                aria-hidden="true"
              />
            ))}
          </span>
          <span aria-hidden="true" className="text-[#151A3D]/25">
            ·
          </span>
          <span className="inline-flex items-center gap-1 text-[#5A5F7A] tabular-nums">
            <Trophy className="h-4 w-4 text-[#FFC83D]" aria-hidden="true" />
            Best: {bestScore}
          </span>
          {combo >= 4 && (
            <span className="text-xs font-extrabold text-[#FF6B57] tabular-nums">
              {Math.min(4, 1 + Math.floor(combo / 4))}x Combo
            </span>
          )}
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
              onClick={togglePause}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#151A3D]/15 px-3 text-xs font-bold text-[#151A3D] hover:bg-[#F4EFE6] cursor-pointer"
            >
              {gameState === "PAUSED" ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              <span>{gameState === "PAUSED" ? "Resume" : "Pause"}</span>
            </button>
          )}
        </div>
      </div>

      {/* Canvas Container (pan-y keeps page scrolling smooth) */}
      <div className="relative overflow-hidden rounded-[22px] bg-[#151A3D]">
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => handlePointerMove(e.clientX)}
          onPointerMove={(e) => {
            if (e.buttons > 0 || e.pointerType === "mouse") {
              handlePointerMove(e.clientX);
            }
          }}
          style={{ touchAction: "pan-y" }}
          className="block w-full select-none"
        />

        {/* Start Overlay */}
        {gameState === "START" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#151A3D]/88 p-6 text-center text-[#FFF9F0]">
            <h3 className="font-display text-2xl sm:text-3xl font-bold">Toy Catcher</h3>
            <p className="mt-2 max-w-md text-sm text-[#FFF9F0]/80">
              Slide the toy chest to catch falling cars, teddies, blocks & golden bonus stars.
              Dodge rain clouds and sleepy snails!
            </p>
            <button
              type="button"
              onClick={startGame}
              className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-[#FFC83D] px-7 py-3 text-base font-bold text-[#151A3D] hover:bg-[#f7bd26] cursor-pointer"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              Start Game
            </button>
          </div>
        )}

        {/* Pause Overlay */}
        {gameState === "PAUSED" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#151A3D]/82 p-6 text-center text-[#FFF9F0]">
            <p className="font-display text-2xl font-bold">Game Paused</p>
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={togglePause}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#FFC83D] px-6 py-2.5 text-sm font-bold text-[#151A3D] cursor-pointer"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                Resume
              </button>
              <button
                type="button"
                onClick={startGame}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-white/25 px-5 py-2.5 text-sm font-bold text-[#FFF9F0] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Restart
              </button>
            </div>
          </div>
        )}

        {/* Game Over & Share Card */}
        {gameState === "GAME_OVER" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#151A3D]/92 p-5 text-center text-[#FFF9F0]">
            <p className="text-xs font-bold tracking-widest uppercase text-[#FFC83D]">
              Great Round!
            </p>
            <h3 className="mt-1 font-display text-3xl font-extrabold tabular-nums">
              Score: {score}
            </h3>
            <p className="mt-1 text-sm text-[#FFF9F0]/80 tabular-nums">
              Best on this device: {bestScore}
            </p>
            {SITE_CONFIG.flags.gameRewardEnabled && SITE_CONFIG.flags.gameRewardText && (
              <p className="mt-2 text-xs text-[#7DD3B0]">{SITE_CONFIG.flags.gameRewardText}</p>
            )}
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={startGame}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#FFC83D] px-5 py-2.5 text-sm font-bold text-[#151A3D] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Play Again
              </button>
              <a
                href={buildWhatsAppUrl(shareMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { source: "toy_catcher_share" })}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#7DD3B0] px-5 py-2.5 text-sm font-bold text-[#151A3D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Share on WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Large Tap Controls for Mobile + Keyboard Hint */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onPointerDown={() => {
            keysRef.current.left = true;
            nudgeChest(-1);
          }}
          onPointerUp={() => {
            keysRef.current.left = false;
          }}
          onPointerLeave={() => {
            keysRef.current.left = false;
          }}
          aria-label="Move toy chest left"
          className="flex-1 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-[#151A3D]/15 bg-[#F4EFE6] text-sm font-bold text-[#151A3D] active:bg-[#FFC83D] cursor-pointer select-none"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          Move Left
        </button>

        <span className="hidden sm:inline text-xs font-semibold text-[#5A5F7A]">
          Drag canvas or use ← / → / A / D
        </span>

        <button
          type="button"
          onPointerDown={() => {
            keysRef.current.right = true;
            nudgeChest(1);
          }}
          onPointerUp={() => {
            keysRef.current.right = false;
          }}
          onPointerLeave={() => {
            keysRef.current.right = false;
          }}
          aria-label="Move toy chest right"
          className="flex-1 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-[#151A3D]/15 bg-[#F4EFE6] text-sm font-bold text-[#151A3D] active:bg-[#FFC83D] cursor-pointer select-none"
        >
          Move Right
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
