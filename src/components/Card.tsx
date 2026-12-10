import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  surface?: "ivory" | "cloud" | "white" | "dark";
  hoverLift?: boolean;
}

const SURFACE_MAP = {
  ivory: "bg-[#FFF9F0] border border-[#151A3D]/10 text-[#151A3D]",
  cloud: "bg-[#F4EFE6] border border-[#151A3D]/10 text-[#151A3D]",
  white: "bg-white border border-[#151A3D]/10 text-[#151A3D]",
  dark: "bg-[#1D234E] border border-white/12 text-[#FFF9F0]",
};

export function Card({
  children,
  surface = "white",
  hoverLift = false,
  className = "",
  ...rest
}: CardProps) {
  return (
    <div
      className={`rounded-[28px] p-6 transition-transform duration-200 ease-out ${
        hoverLift ? "hover:-translate-y-1 hover:shadow-md" : ""
      } ${SURFACE_MAP[surface]} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
