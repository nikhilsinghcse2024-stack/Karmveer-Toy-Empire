import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  surface?: "ivory" | "cloud" | "dark";
  children: ReactNode;
  headerRight?: ReactNode;
  className?: string;
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  surface = "ivory",
  children,
  headerRight,
  className = "",
}: SectionProps) {
  const isDark = surface === "dark";
  const bgClass =
    surface === "dark"
      ? "bg-[#151A3D] text-[#FFF9F0]"
      : surface === "cloud"
        ? "bg-[#F4EFE6] text-[#151A3D]"
        : "bg-[#FFF9F0] text-[#151A3D]";

  return (
    <section id={id} className={`relative overflow-hidden py-16 sm:py-22 ${bgClass} ${className}`}>
      {isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#FFC83D]/12 blur-3xl"
        />
      )}
      {isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-[#5CC3E8]/10 blur-3xl"
        />
      )}

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p
              className={`text-xs font-bold tracking-[0.14em] uppercase ${
                isDark ? "text-[#FFC83D]" : "text-[#5A5F7A]"
              }`}
            >
              {eyebrow}
            </p>
            <h2
              className={`mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem] leading-[1.12] [text-wrap:balance] ${
                isDark ? "text-[#FFF9F0]" : "text-[#151A3D]"
              }`}
            >
              {title}
            </h2>
            {description && (
              <p
                className={`mt-3 text-base sm:text-[17px] leading-relaxed ${
                  isDark ? "text-[#FFF9F0]/80" : "text-[#5A5F7A]"
                }`}
              >
                {description}
              </p>
            )}
          </div>
          {headerRight && <div className="shrink-0">{headerRight}</div>}
        </div>
        {children}
      </div>
    </section>
  );
}
