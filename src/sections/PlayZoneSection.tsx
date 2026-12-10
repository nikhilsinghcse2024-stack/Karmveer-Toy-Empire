import { useState } from "react";
import { Section } from "../components/Section";
import { COPY } from "../data/site";
import { ToyCatcherGame } from "../games/ToyCatcherGame";
import { ToyMatchGame } from "../games/ToyMatchGame";
import type { Language } from "../types";

interface PlayZoneSectionProps {
  lang: Language;
}

export function PlayZoneSection({ lang }: PlayZoneSectionProps) {
  const t = COPY[lang];
  const [activeGame, setActiveGame] = useState<"catcher" | "match">("catcher");

  return (
    <Section
      id="play-zone"
      eyebrow={t.sec04Eyebrow}
      title={t.sec04Title}
      description="Two quick mini-games for parents and kids to play together — only your personal best score is saved locally on your phone or computer."
      surface="cloud"
      headerRight={
        <div className="inline-flex rounded-2xl border border-[#151A3D]/12 bg-white p-1">
          <button
            type="button"
            onClick={() => setActiveGame("catcher")}
            className={`min-h-[40px] rounded-xl px-4 py-1.5 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
              activeGame === "catcher"
                ? "bg-[#151A3D] text-[#FFF9F0]"
                : "text-[#5A5F7A] hover:text-[#151A3D]"
            }`}
          >
            Toy Catcher
          </button>
          <button
            type="button"
            onClick={() => setActiveGame("match")}
            className={`min-h-[40px] rounded-xl px-4 py-1.5 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
              activeGame === "match"
                ? "bg-[#151A3D] text-[#FFF9F0]"
                : "text-[#5A5F7A] hover:text-[#151A3D]"
            }`}
          >
            Toy Match
          </button>
        </div>
      }
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <div className={activeGame === "catcher" ? "block" : "hidden lg:block"}>
          <ToyCatcherGame />
        </div>
        <div className={activeGame === "match" ? "block" : "hidden lg:block"}>
          <ToyMatchGame />
        </div>
      </div>
    </Section>
  );
}
