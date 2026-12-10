import { ArrowUpRight } from "lucide-react";
import { Section } from "../components/Section";
import { ToyIllustration } from "../components/ToyIllustrations";
import { CATEGORIES, COPY } from "../data/site";
import { trackEvent } from "../lib/analytics";
import type { CategoryId, Language } from "../types";

interface CategoryBentoSectionProps {
  lang: Language;
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function CategoryBentoSection({ lang, onSelectCategory }: CategoryBentoSectionProps) {
  const t = COPY[lang];

  return (
    <Section
      id="categories"
      eyebrow={t.sec01Eyebrow}
      title={t.sec01Title}
      description="Tap any aisle below to filter matching sample toys in our catalog and ask our showroom team about today's models."
      surface="ivory"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((cat) => {
          const spanClass = cat.bentoSpan === "wide" ? "sm:col-span-2" : "sm:col-span-1";
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                trackEvent("category_select", { categoryId: cat.id });
                onSelectCategory(cat.id);
              }}
              style={{ backgroundColor: cat.tintBg }}
              className={`group relative flex flex-col justify-between rounded-[28px] border border-[#151A3D]/10 p-6 text-left cursor-pointer transition-transform duration-200 ease-out hover:-translate-y-1 hover:shadow-md ${spanClass}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold tracking-wide text-[#5A5F7A]">
                    {cat.ageHint}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#151A3D]">
                    {lang === "MR" ? cat.titleMr : cat.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5A5F7A]">
                    {cat.subtitle}
                  </p>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/80 text-[#151A3D] border border-[#151A3D]/10 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-5 flex items-end justify-between">
                <span className="text-xs font-bold text-[#151A3D] underline decoration-[#151A3D]/25 underline-offset-4 group-hover:decoration-[#FF6B57]">
                  Browse aisle
                </span>
                <ToyIllustration
                  kind={cat.illustration}
                  className="h-20 w-24 shrink-0 transition-transform duration-200 group-hover:scale-105"
                />
              </div>
            </button>
          );
        })}
      </div>
    </Section>
  );
}
