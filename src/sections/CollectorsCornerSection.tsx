import { MessageCircle } from "lucide-react";
import { ImagePlaceholder } from "../components/ImagePlaceholder";
import { Section } from "../components/Section";
import { COLLECTORS_ITEMS, COPY, SITE_CONFIG, buildWhatsAppUrl } from "../data/site";
import { trackEvent } from "../lib/analytics";
import type { Language } from "../types";

interface CollectorsCornerSectionProps {
  lang: Language;
}

export function CollectorsCornerSection({ lang }: CollectorsCornerSectionProps) {
  const t = COPY[lang];

  return (
    <Section
      id="collectors"
      eyebrow={t.sec05Eyebrow}
      title={t.sec05Title}
      description="For young enthusiasts and adult collectors in Nashik — explore Hot Wheels, Matchbox, and display-scale diecast models at our showroom."
      surface="dark"
      headerRight={
        <a
          href={buildWhatsAppUrl(
            `Hello ${SITE_CONFIG.brandName}, could you share new Hot Wheels / Matchbox / diecast arrivals in store?`
          )}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { source: "collectors_corner" })}
          className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#FFC83D] px-5 py-2.5 text-sm font-bold text-[#151A3D] hover:bg-[#f7bd26] transition-colors whitespace-nowrap"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Ask about new arrivals
        </a>
      }
    >
      {/* Horizontal scroller */}
      <div className="-mx-4 flex gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0 snap-x snap-mandatory">
        {COLLECTORS_ITEMS.map((item) => (
          <article
            key={item.id}
            className="group w-[290px] sm:w-[320px] shrink-0 snap-start rounded-[28px] border border-white/12 bg-[#1D234E] p-4 transition-transform duration-200 hover:-translate-y-1"
          >
            <ImagePlaceholder
              src={item.imageSrc}
              alt={item.name}
              illustration="diecast"
              dark
              isPlaceholder={item.isPlaceholder}
              placeholderLabel="Placeholder showcase · Confirm stock"
            />
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#FFF9F0]/70">
              <span>{item.scaleLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{item.seriesLabel}</span>
            </div>
            <h3 className="mt-1.5 font-display text-xl font-bold tracking-wide text-[#FFF9F0]">
              {item.name}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#FFF9F0]/75">{item.note}</p>
            <div className="mt-4 pt-3 border-t border-white/10">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${SITE_CONFIG.brandName}, I'd like to ask about "${item.name}" availability.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", { source: "collectors_card", item: item.id })
                }
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FFC83D] hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
