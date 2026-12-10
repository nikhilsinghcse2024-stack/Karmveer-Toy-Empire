import { forwardRef, useRef, useState, type ButtonHTMLAttributes, type MouseEvent } from "react";
import { useMotionPreferences } from "../hooks/useMotionPreferences";

type ButtonVariant = "sunshine" | "ink" | "coral" | "outline" | "ghost" | "light";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  sunshine:
    "bg-[#FFC83D] text-[#151A3D] hover:bg-[#f7bd26] shadow-sm border border-[#151A3D]/10",
  ink: "bg-[#151A3D] text-[#FFF9F0] hover:bg-[#1f2654] shadow-sm border border-transparent",
  coral: "bg-[#FF6B57] text-white hover:bg-[#f35a46] shadow-sm border border-transparent",
  outline:
    "bg-transparent text-[#151A3D] border border-[#151A3D]/20 hover:border-[#151A3D] hover:bg-[#151A3D]/5",
  ghost: "bg-transparent text-[#151A3D] hover:bg-[#151A3D]/5 border border-transparent",
  light:
    "bg-[#FFF9F0] text-[#151A3D] hover:bg-white border border-white/20 shadow-sm",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-[40px] px-4 py-2 text-sm",
  md: "min-h-[46px] px-6 py-2.5 text-[15px]",
  lg: "min-h-[52px] px-7 py-3 text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "sunshine",
    size = "md",
    magnetic = false,
    className = "",
    children,
    onMouseMove,
    onMouseLeave,
    style,
    ...rest
  },
  ref
) {
  const { disableHeavyEffects } = useMotionPreferences();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const localRef = useRef<HTMLButtonElement | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    onMouseMove?.(e);
    if (!magnetic || disableHeavyEffects) return;
    const el = localRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(e);
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  return (
    <button
      ref={(node) => {
        localRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        transform:
          magnetic && !disableHeavyEffects && (offset.x !== 0 || offset.y !== 0)
            ? `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`
            : style?.transform,
      }}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
});
