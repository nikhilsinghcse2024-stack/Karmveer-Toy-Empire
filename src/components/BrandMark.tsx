import { useState } from "react";

interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 44, className = "" }: BrandMarkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <span
      style={{ width: size, height: size }}
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-white/90 shadow-sm ring-1 ring-[#151A3D]/10 backdrop-blur-md overflow-hidden ${className}`}
    >
      {!imgFailed ? (
        <img
          src="/logo.png"
          alt="Karmaveer Toy Empire logo"
          width={size}
          height={size}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain p-1"
        />
      ) : (
        <svg
          viewBox="0 0 48 48"
          width={size - 4}
          height={size - 4}
          aria-hidden="true"
          className="block"
        >
          {/* Rainbow ring around a toy block */}
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke="#FFC83D"
            strokeWidth="3.2"
            strokeDasharray="24 7"
            strokeDashoffset="4"
            strokeLinecap="round"
          />
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke="#FF6B57"
            strokeWidth="3.2"
            strokeDasharray="18 48"
            strokeDashoffset="-22"
            strokeLinecap="round"
          />
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke="#5CC3E8"
            strokeWidth="3.2"
            strokeDasharray="18 48"
            strokeDashoffset="-44"
            strokeLinecap="round"
          />
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke="#7DD3B0"
            strokeWidth="3.2"
            strokeDasharray="16 50"
            strokeDashoffset="-66"
            strokeLinecap="round"
          />
          {/* Toy block inside */}
          <rect x="15" y="17" width="18" height="16" rx="4" fill="#151A3D" />
          <rect x="17.5" y="13.5" width="5" height="3.5" rx="1.2" fill="#FF6B57" />
          <rect x="25.5" y="13.5" width="5" height="3.5" rx="1.2" fill="#5CC3E8" />
          <circle cx="24" cy="25" r="3.4" fill="#FFC83D" />
        </svg>
      )}
    </span>
  );
}
