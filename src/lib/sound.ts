let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  try {
    if (typeof window === "undefined") return null;
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    if (!audioCtx) {
      audioCtx = new Ctor();
    }
    if (audioCtx.state === "suspended") {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

export function playTone(
  kind: "catch" | "bonus" | "oops" | "flip" | "match" | "win",
  enabled: boolean
): void {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const makeNote = (freq: number, start: number, dur: number, type: OscillatorType = "sine", gainVal = 0.08) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(gainVal, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    };

    switch (kind) {
      case "catch":
        makeNote(523.25, now, 0.11, "triangle", 0.08);
        makeNote(659.25, now + 0.05, 0.12, "triangle", 0.07);
        break;
      case "bonus":
        makeNote(587.33, now, 0.1, "sine", 0.09);
        makeNote(783.99, now + 0.06, 0.12, "sine", 0.09);
        makeNote(1046.5, now + 0.12, 0.18, "sine", 0.08);
        break;
      case "oops":
        makeNote(280, now, 0.15, "sine", 0.07);
        makeNote(210, now + 0.1, 0.2, "sine", 0.06);
        break;
      case "flip":
        makeNote(420, now, 0.06, "sine", 0.05);
        break;
      case "match":
        makeNote(523.25, now, 0.09, "triangle", 0.07);
        makeNote(783.99, now + 0.07, 0.14, "triangle", 0.08);
        break;
      case "win":
        makeNote(523.25, now, 0.12, "triangle", 0.08);
        makeNote(659.25, now + 0.09, 0.12, "triangle", 0.08);
        makeNote(783.99, now + 0.18, 0.14, "triangle", 0.08);
        makeNote(1046.5, now + 0.27, 0.25, "triangle", 0.09);
        break;
    }
  } catch {
    // Ignore Web Audio errors silently
  }
}
