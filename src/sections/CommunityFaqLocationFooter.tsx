import {
  ChevronDown,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useState } from "react";
import { BrandMark } from "../components/BrandMark";
import { ImagePlaceholder } from "../components/ImagePlaceholder";
import { Section } from "../components/Section";
import {
  COPY,
  FAQS,
  INSTAGRAM_SLOTS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "../data/site";
import { trackEvent } from "../lib/analytics";
import type { Language } from "../types";

interface CommunityFaqLocationFooterProps {
  lang: Language;
  onNavigateSection: (id: string) => void;
}

export function CommunityFaqLocationFooter({
  lang,
  onNavigateSection,
}: CommunityFaqLocationFooterProps) {
  const t = COPY[lang];
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0]?.id ?? "");

  return (
    <>
      {/* 10 Instagram Strip */}
      <Section
        id="instagram"
        eyebrow={t.sec10Eyebrow}
        title={t.sec10Title}
        description={`Placeholder reels & posts preview — confirm handle ${SITE_CONFIG.social.instagramHandle} with the store.`}
        surface="ivory"
        headerRight={
          <a
            href={SITE_CONFIG.social.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("cta_click", { target: "instagram_follow" })}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#151A3D] px-5 py-2.5 text-sm font-bold text-[#FFF9F0] hover:bg-[#1f2654] transition-colors whitespace-nowrap"
          >
            <Instagram className="h-4 w-4 text-[#FFC83D]" aria-hidden="true" />
            Follow us ({SITE_CONFIG.social.instagramHandle})
          </a>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INSTAGRAM_SLOTS.map((post) => (
            <a
              key={post.id}
              href={SITE_CONFIG.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-[26px] border border-[#151A3D]/10 bg-white p-3.5 transition-transform duration-200 hover:-translate-y-1"
            >
              <ImagePlaceholder
                alt={post.title}
                illustration={post.illustration}
                tintBg={post.tintBg}
                aspectClass="aspect-square"
                isPlaceholder={post.isPlaceholder}
                placeholderLabel={post.formatLabel}
              />
              <div className="mt-3 px-1">
                <p className="font-display text-base font-bold text-[#151A3D]">{post.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#5A5F7A]">{post.caption}</p>
              </div>
            </a>
          ))}
        </div>
      </Section>

      {/* 11 FAQ Accordion */}
      <Section
        id="faq"
        eyebrow={t.sec11Eyebrow}
        title={t.sec11Title}
        description="Helpful answers for parents before you visit or message us. Placeholder policy items are clearly noted so you can confirm with the store."
        surface="cloud"
      >
        <div className="mx-auto max-w-3xl divide-y divide-[#151A3D]/10 rounded-[28px] border border-[#151A3D]/10 bg-[#FFF9F0] px-5 sm:px-8">
          {FAQS.map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <div key={item.id} className="py-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenFaqId(isOpen ? "" : item.id)}
                  className="flex w-full items-center justify-between gap-4 py-2 text-left cursor-pointer"
                >
                  <span className="font-display text-base sm:text-lg font-bold text-[#151A3D]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#5A5F7A] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#FF6B57]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="pb-2 pt-1 text-sm sm:text-[15px] leading-relaxed text-[#5A5F7A]"
                  >
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Section>

      {/* Location & Hours */}
      <section id="location" className="bg-[#FFF9F0] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#5A5F7A]">
              Location & Hours
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#151A3D] sm:text-4xl">
              Find us in Adgaon, Nashik
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Stylised Embedded Google Map */}
            <div className="overflow-hidden rounded-[28px] border border-[#151A3D]/12 bg-[#F4EFE6] lg:col-span-7 min-h-[340px]">
              <iframe
                title={`Google Map for ${SITE_CONFIG.brandName}`}
                src={SITE_CONFIG.maps.embedQueryUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full border-0"
              />
            </div>

            {/* Hours Table + Click-to-Call + Get Directions */}
            <div className="flex flex-col justify-between rounded-[28px] border border-[#151A3D]/10 bg-[#F4EFE6] p-6 sm:p-7 lg:col-span-5">
              <div className="space-y-5">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#FF6B57]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Showroom Address</span>
                  </div>
                  <p className="mt-2 font-display text-lg font-bold text-[#151A3D]">
                    {SITE_CONFIG.brandName}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#5A5F7A]">
                    {SITE_CONFIG.address.full}
                  </p>
                </div>

                <div className="border-t border-[#151A3D]/10 pt-4">
                  <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#5A5F7A]">
                    <Clock className="h-4 w-4 text-[#151A3D]" aria-hidden="true" />
                    <span>Opening Hours</span>
                  </div>
                  <dl className="mt-3 space-y-2 text-sm">
                    {SITE_CONFIG.hours.scheduleRows.map((row) => (
                      <div key={row.day} className="flex items-center justify-between gap-4">
                        <dt className="font-semibold text-[#151A3D]">{row.day}</dt>
                        <dd className="text-[#5A5F7A] tabular-nums">{row.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("cta_click", { target: "location_directions" })}
                  className="flex-1 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#151A3D] px-4 py-2.5 text-sm font-bold text-[#FFF9F0] whitespace-nowrap"
                >
                  <MapPin className="h-4 w-4 text-[#FFC83D]" aria-hidden="true" />
                  Get Directions
                  <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  onClick={() => trackEvent("cta_click", { target: "location_call" })}
                  className="flex-1 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#FFC83D] px-4 py-2.5 text-sm font-bold text-[#151A3D] whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#151A3D] pb-24 pt-14 text-[#FFF9F0] md:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <BrandMark size={44} />
                <span className="font-display text-xl font-bold tracking-tight">
                  {SITE_CONFIG.brandName}
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FFF9F0]/75">
                {SITE_CONFIG.address.full}
              </p>
              <div className="mt-4 flex items-center gap-3">
                <a
                  href={buildWhatsAppUrl(`Hello ${SITE_CONFIG.brandName}, I'd like to enquire.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Karmaveer Toy Empire"
                  onClick={() => trackEvent("whatsapp_click", { source: "footer" })}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#FFC83D] hover:bg-white/20 transition-colors"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram ${SITE_CONFIG.social.instagramHandle} (confirm handle)`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#FFF9F0] hover:bg-white/20 transition-colors"
                >
                  <Instagram className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-bold tracking-wider uppercase text-[#FFC83D]">
                Quick Links
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-[#FFF9F0]/80">
                {[
                  { id: "categories", label: "Categories" },
                  { id: "catalog", label: "Toy Catalog" },
                  { id: "gift-finder", label: "Gift Finder" },
                  { id: "play-zone", label: "Play Zone" },
                  { id: "collectors", label: "Collectors" },
                  { id: "birthdays", label: "Birthdays & Bulk" },
                  { id: "visit-store", label: "Visit Store" },
                  { id: "faq", label: "FAQ" },
                ].map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateSection(link.id);
                      }}
                      className="hover:text-[#FFC83D] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-bold tracking-wider uppercase text-[#FFC83D]">
                Store Hours & Call
              </p>
              <p className="mt-3 text-sm text-[#FFF9F0]/80">{SITE_CONFIG.hours.label}</p>
              <a
                href={SITE_CONFIG.phoneHref}
                className="mt-2 inline-block text-sm font-bold text-[#FFF9F0] hover:text-[#FFC83D] tabular-nums"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
              <p className="mt-2 text-xs text-[#FFF9F0]/60">{SITE_CONFIG.rating.label} · {SITE_CONFIG.rating.countLabel}</p>
            </div>
          </div>

          <div className="mt-10 border-t border-white/15 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#FFF9F0]/70">
            <p>{SITE_CONFIG.parentsNotice}</p>
            <p className="shrink-0">
              © {new Date().getFullYear()} {SITE_CONFIG.brandName}. Adgaon, Nashik.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
