import { ChevronLeft, ChevronRight, ExternalLink, Quote, Star } from "lucide-react";
import { useState } from "react";
import { Section } from "../components/Section";
import { COPY, REVIEWS, SITE_CONFIG } from "../data/site";
import type { Language } from "../types";

interface CustomerVoicesSectionProps {
  lang: Language;
}

export function CustomerVoicesSection({ lang }: CustomerVoicesSectionProps) {
  const t = COPY[lang];
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length);
  const next = () => setActiveIndex((i) => (i + 1) % REVIEWS.length);
  const current = REVIEWS[activeIndex];

  return (
    <Section
      id="reviews"
      eyebrow={t.sec09Eyebrow}
      title={t.sec09Title}
      description={`${SITE_CONFIG.rating.label} from ${SITE_CONFIG.rating.countLabel}. Customer quotes are shown verbatim from Google reviews.`}
      surface="dark"
      headerRight={
        <a
          href={SITE_CONFIG.rating.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-white/20 px-4 py-2 text-sm font-bold text-[#FFF9F0] hover:bg-white/10 transition-colors whitespace-nowrap"
        >
          <span>Read all reviews on Google</span>
          <ExternalLink className="h-4 w-4 text-[#FFC83D]" aria-hidden="true" />
        </a>
      }
    >
      <div className="rounded-[32px] border border-white/12 bg-[#1D234E] p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-0.5" aria-label={`${current.rating} out of 5 stars`}>
              {Array.from({ length: current.rating }).map((_, idx) => (
                <Star
                  key={idx}
                  className="h-4 w-4 fill-[#FFC83D] text-[#FFC83D]"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="text-xs font-bold tracking-wider uppercase text-[#FFC83D]">
              {current.sourceLabel}
            </span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span className="text-xs font-semibold text-[#FFF9F0]/75">{current.category}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous review"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#FFF9F0] hover:bg-white/15 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next review"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#FFF9F0] hover:bg-white/15 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <blockquote className="mt-6 relative">
          <Quote
            className="h-8 w-8 text-[#FFC83D]/35 mb-3"
            aria-hidden="true"
          />
          <p className="font-display text-xl sm:text-2xl lg:text-[1.75rem] leading-snug font-semibold text-[#FFF9F0] [text-wrap:balance]">
            “{current.quote}”
          </p>
        </blockquote>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <div>
            <p className="text-sm font-bold text-[#FFF9F0]">{current.reviewerName}</p>
            <p className="text-xs text-[#FFF9F0]/65">
              {current.sourceLabel} · {SITE_CONFIG.brandName}
            </p>
          </div>

          <div className="flex items-center gap-2" role="tablist" aria-label="Select review">
            {REVIEWS.map((rev, idx) => (
              <button
                key={rev.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Review ${idx + 1}: ${rev.category}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex ? "w-7 bg-[#FFC83D]" : "w-2.5 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
