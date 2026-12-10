import { useState } from "react";
import type { ToyIllustrationKind } from "../types";
import { ToyIllustration } from "./ToyIllustrations";

interface ImagePlaceholderProps {
  src?: string;
  alt: string;
  illustration: ToyIllustrationKind;
  tintBg?: string;
  aspectClass?: string;
  isPlaceholder?: boolean;
  placeholderLabel?: string;
  dark?: boolean;
  className?: string;
}

export function ImagePlaceholder({
  src,
  alt,
  illustration,
  tintBg = "#FFF3D6",
  aspectClass = "aspect-[4/3]",
  isPlaceholder = true,
  placeholderLabel = "Sample visual · Confirm photo with store",
  dark = false,
  className = "",
}: ImagePlaceholderProps) {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(src) && !imgError;

  return (
    <div
      style={!showImage ? { backgroundColor: tintBg } : undefined}
      className={`relative overflow-hidden rounded-[22px] ${aspectClass} ${
        !showImage ? "placeholder-shimmer" : ""
      } ${dark ? "bg-[#1D234E]" : ""} ${className}`}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center">
          <ToyIllustration kind={illustration} className="h-24 w-24 sm:h-28 sm:w-28" />
        </div>
      )}

      {isPlaceholder && (
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 px-3 py-2 text-[11px] font-medium tracking-wide ${
            showImage
              ? "bg-gradient-to-t from-[#151A3D]/80 via-[#151A3D]/40 to-transparent text-[#FFF9F0]"
              : dark
                ? "text-[#FFF9F0]/75"
                : "text-[#5A5F7A]"
          }`}
        >
          {placeholderLabel}
        </div>
      )}
    </div>
  );
}
