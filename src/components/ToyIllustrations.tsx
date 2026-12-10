import type { ToyIllustrationKind } from "../types";

interface ToyIllustrationProps {
  kind: ToyIllustrationKind;
  className?: string;
}

export function ToyIllustration({ kind, className = "w-24 h-24" }: ToyIllustrationProps) {
  switch (kind) {
    case "rideon":
    case "car":
      return (
        <svg viewBox="0 0 120 90" className={className} aria-hidden="true" fill="none">
          <ellipse cx="60" cy="76" rx="44" ry="7" fill="#151A3D" fillOpacity="0.08" />
          <path
            d="M20 53C20 46 25 41 32 41H86C94 41 101 47 101 55V62C101 65 98 67 95 67H25C22 67 20 65 20 62V53Z"
            fill="#FFC83D"
            stroke="#151A3D"
            strokeWidth="2.8"
          />
          <path
            d="M35 41L43 24C45 21 48 19 52 19H71C75 19 79 22 81 26L87 41H35Z"
            fill="#5CC3E8"
            stroke="#151A3D"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <line x1="59" y1="20" x2="59" y2="41" stroke="#151A3D" strokeWidth="2.4" />
          <circle cx="37" cy="67" r="10.5" fill="#151A3D" />
          <circle cx="37" cy="67" r="4.5" fill="#FFF9F0" />
          <circle cx="83" cy="67" r="10.5" fill="#151A3D" />
          <circle cx="83" cy="67" r="4.5" fill="#FFF9F0" />
          <circle cx="96" cy="52" r="3" fill="#FF6B57" />
        </svg>
      );
    case "drone":
      return (
        <svg viewBox="0 0 120 90" className={className} aria-hidden="true" fill="none">
          <ellipse cx="60" cy="76" rx="34" ry="6" fill="#151A3D" fillOpacity="0.08" />
          <line x1="25" y1="30" x2="95" y2="30" stroke="#151A3D" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="42" y1="36" x2="36" y2="56" stroke="#151A3D" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="78" y1="36" x2="84" y2="56" stroke="#151A3D" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="44" y="25" width="32" height="16" rx="8" fill="#5CC3E8" stroke="#151A3D" strokeWidth="2.8" />
          <circle cx="60" cy="33" r="4.5" fill="#151A3D" />
          <circle cx="60" cy="33" r="1.8" fill="#FFC83D" />
          <ellipse cx="26" cy="24" rx="14" ry="3.5" fill="#FF6B57" stroke="#151A3D" strokeWidth="2" />
          <ellipse cx="94" cy="24" rx="14" ry="3.5" fill="#FF6B57" stroke="#151A3D" strokeWidth="2" />
          <circle cx="26" cy="30" r="3.5" fill="#FFC83D" stroke="#151A3D" strokeWidth="2" />
          <circle cx="94" cy="30" r="3.5" fill="#FFC83D" stroke="#151A3D" strokeWidth="2" />
        </svg>
      );
    case "hoverboard":
      return (
        <svg viewBox="0 0 120 90" className={className} aria-hidden="true" fill="none">
          <ellipse cx="60" cy="74" rx="42" ry="6" fill="#151A3D" fillOpacity="0.08" />
          <path
            d="M28 50C28 44 33 40 40 40H80C87 40 92 44 92 50C92 56 87 60 80 60H40C33 60 28 56 28 50Z"
            fill="#FF6B57"
            stroke="#151A3D"
            strokeWidth="2.8"
          />
          <rect x="52" y="44" width="16" height="12" rx="4" fill="#151A3D" />
          <circle cx="60" cy="50" r="3" fill="#7DD3B0" />
          <circle cx="26" cy="50" r="14" fill="#151A3D" />
          <circle cx="26" cy="50" r="7" fill="#FFC83D" />
          <circle cx="94" cy="50" r="14" fill="#151A3D" />
          <circle cx="94" cy="50" r="7" fill="#FFC83D" />
        </svg>
      );
    case "jcb":
      return (
        <svg viewBox="0 0 120 90" className={className} aria-hidden="true" fill="none">
          <ellipse cx="60" cy="76" rx="42" ry="6" fill="#151A3D" fillOpacity="0.08" />
          <rect x="24" y="42" width="44" height="22" rx="5" fill="#FFC83D" stroke="#151A3D" strokeWidth="2.8" />
          <rect x="30" y="23" width="24" height="19" rx="4" fill="#5CC3E8" stroke="#151A3D" strokeWidth="2.8" />
          <path d="M68 48L86 27L98 39" stroke="#151A3D" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M94 37L105 46L96 55L88 46Z" fill="#FF6B57" stroke="#151A3D" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="34" cy="66" r="9.5" fill="#151A3D" />
          <circle cx="34" cy="66" r="4" fill="#FFF9F0" />
          <circle cx="58" cy="66" r="9.5" fill="#151A3D" />
          <circle cx="58" cy="66" r="4" fill="#FFF9F0" />
        </svg>
      );
    case "diecast":
      return (
        <svg viewBox="0 0 120 90" className={className} aria-hidden="true" fill="none">
          <ellipse cx="60" cy="74" rx="44" ry="6" fill="#151A3D" fillOpacity="0.1" />
          <path
            d="M18 54L27 42L44 39L57 29H77L89 41L102 46L104 56H18V54Z"
            fill="#FF6B57"
            stroke="#151A3D"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M56 32H74L83 41H49L56 32Z" fill="#FFF9F0" stroke="#151A3D" strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="25" y1="50" x2="96" y2="50" stroke="#FFC83D" strokeWidth="3" />
          <circle cx="36" cy="58" r="9" fill="#151A3D" />
          <circle cx="36" cy="58" r="4" fill="#5CC3E8" />
          <circle cx="85" cy="58" r="9" fill="#151A3D" />
          <circle cx="85" cy="58" r="4" fill="#5CC3E8" />
        </svg>
      );
    case "blocks":
      return (
        <svg viewBox="0 0 120 90" className={className} aria-hidden="true" fill="none">
          <ellipse cx="60" cy="76" rx="38" ry="6" fill="#151A3D" fillOpacity="0.08" />
          <rect x="24" y="45" width="32" height="26" rx="5" fill="#5CC3E8" stroke="#151A3D" strokeWidth="2.6" />
          <rect x="60" y="45" width="32" height="26" rx="5" fill="#7DD3B0" stroke="#151A3D" strokeWidth="2.6" />
          <rect x="42" y="21" width="32" height="24" rx="5" fill="#FFC83D" stroke="#151A3D" strokeWidth="2.6" />
          <rect x="48" y="15" width="7" height="6" rx="2" fill="#FF6B57" stroke="#151A3D" strokeWidth="2.2" />
          <rect x="61" y="15" width="7" height="6" rx="2" fill="#FF6B57" stroke="#151A3D" strokeWidth="2.2" />
        </svg>
      );
    case "teddy":
      return (
        <svg viewBox="0 0 120 90" className={className} aria-hidden="true" fill="none">
          <ellipse cx="60" cy="76" rx="32" ry="6" fill="#151A3D" fillOpacity="0.08" />
          <circle cx="43" cy="23" r="8" fill="#F2B880" stroke="#151A3D" strokeWidth="2.5" />
          <circle cx="77" cy="23" r="8" fill="#F2B880" stroke="#151A3D" strokeWidth="2.5" />
          <circle cx="60" cy="34" r="17" fill="#F7CFA2" stroke="#151A3D" strokeWidth="2.6" />
          <ellipse cx="60" cy="60" rx="18" ry="16" fill="#F7CFA2" stroke="#151A3D" strokeWidth="2.6" />
          <ellipse cx="60" cy="61" rx="9" ry="9" fill="#FFF9F0" />
          <circle cx="54" cy="31" r="2.2" fill="#151A3D" />
          <circle cx="66" cy="31" r="2.2" fill="#151A3D" />
          <ellipse cx="60" cy="38" rx="6" ry="4.5" fill="#FFF9F0" />
          <circle cx="60" cy="36.5" r="2.2" fill="#FF6B57" />
          <circle cx="41" cy="56" r="6" fill="#F2B880" stroke="#151A3D" strokeWidth="2.4" />
          <circle cx="79" cy="56" r="6" fill="#F2B880" stroke="#151A3D" strokeWidth="2.4" />
        </svg>
      );
    case "hamper":
      return (
        <svg viewBox="0 0 120 90" className={className} aria-hidden="true" fill="none">
          <ellipse cx="60" cy="76" rx="38" ry="6" fill="#151A3D" fillOpacity="0.08" />
          <rect x="28" y="34" width="64" height="38" rx="6" fill="#FFC83D" stroke="#151A3D" strokeWidth="2.6" />
          <rect x="24" y="27" width="72" height="11" rx="4" fill="#FFF9F0" stroke="#151A3D" strokeWidth="2.6" />
          <rect x="55" y="27" width="10" height="45" fill="#FF6B57" stroke="#151A3D" strokeWidth="2.2" />
          <path d="M60 27C52 17 42 19 46 27H60Z" fill="#FF6B57" stroke="#151A3D" strokeWidth="2.2" />
          <path d="M60 27C68 17 78 19 74 27H60Z" fill="#FF6B57" stroke="#151A3D" strokeWidth="2.2" />
        </svg>
      );
    case "rocket":
      return (
        <svg viewBox="0 0 120 90" className={className} aria-hidden="true" fill="none">
          <ellipse cx="60" cy="76" rx="30" ry="5.5" fill="#151A3D" fillOpacity="0.08" />
          <path d="M60 14C73 25 76 42 73 59H47C44 42 47 25 60 14Z" fill="#FFF9F0" stroke="#151A3D" strokeWidth="2.6" />
          <path d="M47 47L36 60H48L47 47Z" fill="#FF6B57" stroke="#151A3D" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M73 47L84 60H72L73 47Z" fill="#FF6B57" stroke="#151A3D" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="60" cy="36" r="7" fill="#5CC3E8" stroke="#151A3D" strokeWidth="2.4" />
          <path d="M53 59L60 72L67 59H53Z" fill="#FFC83D" stroke="#151A3D" strokeWidth="2.2" />
        </svg>
      );
    case "showroom":
    default:
      return (
        <svg viewBox="0 0 120 90" className={className} aria-hidden="true" fill="none">
          <ellipse cx="60" cy="76" rx="44" ry="6" fill="#151A3D" fillOpacity="0.08" />
          <rect x="20" y="34" width="80" height="38" rx="6" fill="#FFF9F0" stroke="#151A3D" strokeWidth="2.6" />
          <path d="M16 34L24 19H96L104 34H16Z" fill="#FF6B57" stroke="#151A3D" strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="49" y="47" width="22" height="25" rx="3" fill="#5CC3E8" stroke="#151A3D" strokeWidth="2.4" />
          <rect x="27" y="45" width="15" height="15" rx="3" fill="#FFC83D" stroke="#151A3D" strokeWidth="2.2" />
          <rect x="78" y="45" width="15" height="15" rx="3" fill="#7DD3B0" stroke="#151A3D" strokeWidth="2.2" />
        </svg>
      );
  }
}

interface SectionDividerProps {
  fillHex: string;
  flip?: boolean;
}

export function SectionDivider({ fillHex, flip = false }: SectionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none select-none pointer-events-none ${flip ? "rotate-180" : ""}`}
    >
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="block w-full h-7 sm:h-10"
      >
        <path
          d="M0,24 C120,48 240,0 360,24 C480,48 600,0 720,24 C840,48 960,0 1080,24 C1200,48 1320,0 1440,24 L1440,48 L0,48 Z"
          fill={fillHex}
        />
      </svg>
    </div>
  );
}
