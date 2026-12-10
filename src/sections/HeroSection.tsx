import { motion } from "motion/react";
import { ArrowDown, Clock, MapPin, MessageCircle, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../components/Button";
import { ToyIllustration } from "../components/ToyIllustrations";
import { useMotionPreferences } from "../hooks/useMotionPreferences";
import { CATEGORIES, COPY, SITE_CONFIG, buildWhatsAppUrl } from "../data/site";
import { trackEvent } from "../lib/analytics";
import { getStoreOpenStatus } from "../lib/storeHours";
import type { Language } from "../types";

interface HeroSectionProps {
  lang: Language;
  onExploreClick: () => void;
}

export function HeroSection({ lang, onExploreClick }: HeroSectionProps) {
  const t = COPY[lang];
  const { disableHeavyEffects, prefersReducedMotion } = useMotionPreferences();
  const [scrollY, setScrollY] = useState(0);
  const [isOpenNow, setIsOpenNow] = useState(() => getStoreOpenStatus().isOpen);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIsOpenNow(getStoreOpenStatus().isOpen);
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (disableHeavyEffects) return;
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 450));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [disableHeavyEffects]);

  const waHref = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brandName}, I'd like to ask about toys available at your Adgaon, Nashik showroom.`
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FFF9F0] pt-6 pb-10 sm:pt-12 sm:pb-16"
    >
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[420px] w-[420px] rounded-full bg-[#FFC83D]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[340px] w-[340px] rounded-full bg-[#5CC3E8]/14 blur-3xl"
      />

      {/* Page-load micro toy car track intro (desktop & motion-allowed only) */}
      {!disableHeavyEffects && (
        <div
          aria-hidden="true"
          className="mx-auto mb-5 hidden max-w-6xl px-4 sm:px-6 lg:block lg:px-8"
        >
          <div className="relative h-6 overflow-hidden">
            <div className="absolute inset-x-0 top-1/2 h-px bg-[#151A3D]/12" />
            <motion.div
              initial={{ x: "-10%", opacity: 0 }}
              animate={{ x: "105%", opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative -top-1 inline-flex items-center gap-1"
            >
              <span className="inline-block h-2.5 w-6 rounded-full bg-[#FF6B57]" />
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#151A3D]" />
            </motion.div>
          </div>
        </div>
      )}

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Editorial Headline + CTAs + Trust Cards */}
          <div className="lg:col-span-7">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#5A5F7A]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#FF6B57]" aria-hidden="true" />
              <span>Adgaon, Nashik · Showroom</span>
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="mt-3 font-display text-[2.45rem] leading-[1.04] font-extrabold tracking-tight text-[#151A3D] sm:text-5xl lg:text-[4rem] [text-wrap:balance]"
            >
              {t.heroHeadlineLead}{" "}
              <span className="italic text-[#FF6B57] underline decoration-[#FFC83D] decoration-4 underline-offset-8">
                {t.heroHeadlineAccent}
              </span>{" "}
              {t.heroHeadlineTail}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="mt-5 max-w-xl text-[17px] leading-relaxed text-[#5A5F7A] sm:text-lg"
            >
              {t.heroSub}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <Button
                variant="sunshine"
                size="lg"
                magnetic
                onClick={() => {
                  trackEvent("cta_click", { target: "hero_explore_toys" });
                  onExploreClick();
                }}
              >
                {t.exploreToys}
              </Button>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { source: "hero" })}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-[#151A3D] px-7 py-3 text-base font-semibold text-[#FFF9F0] hover:bg-[#1f2654] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-5 w-5 text-[#FFC83D]" aria-hidden="true" />
                {t.whatsappUs}
              </a>
            </motion.div>

            {/* Live Status Card + Google Rating Card */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2 max-w-xl">
              <div className="flex items-center gap-3.5 rounded-[22px] border border-[#151A3D]/10 bg-white/85 px-4 py-3.5 shadow-xs backdrop-blur-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5F7F0] text-[#151A3D]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#151A3D]">
                    {isOpenNow ? `${t.openNow} · ${t.until9pm}` : `${t.closedNow} · ${t.opensAt10am}`}
                  </p>
                  <p className="text-xs text-[#5A5F7A] truncate">Mon–Sun · 10:00 AM – 9:00 PM</p>
                </div>
              </div>

              <a
                href="#reviews"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex items-center gap-3.5 rounded-[22px] border border-[#151A3D]/10 bg-white/85 px-4 py-3.5 shadow-xs backdrop-blur-sm hover:border-[#FFC83D] transition-colors"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF3D6] text-[#151A3D]">
                  <Star className="h-5 w-5 fill-[#FFC83D] text-[#151A3D]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#151A3D] tabular-nums">
                    {SITE_CONFIG.rating.score} · {SITE_CONFIG.rating.countLabel}
                  </p>
                  <p className="text-xs text-[#5A5F7A]">{SITE_CONFIG.rating.label}</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Art-Directed Floating Toy Cluster + Sticker */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-md rounded-[34px] border border-[#151A3D]/10 bg-[#F4EFE6] p-5 sm:p-7 shadow-[0_18px_48px_rgba(21,26,61,0.08)]">
              {/* Sticker-style starting price badge */}
              <div
                className={`relative z-10 inline-block rounded-2xl border-2 border-[#151A3D] bg-[#FFC83D] px-4 py-2 text-xs font-extrabold tracking-wide text-[#151A3D] shadow-sm transition-transform duration-200 ${
                  disableHeavyEffects ? "" : "-rotate-2 hover:rotate-1"
                }`}
              >
                {SITE_CONFIG.startingPriceNote}
              </div>

              {/* Playful SVG Toy Cluster */}
              <div
                style={
                  disableHeavyEffects
                    ? undefined
                    : { transform: `translate3d(0, ${(scrollY * -0.04).toFixed(1)}px, 0)` }
                }
                className="mt-4 grid grid-cols-2 gap-3.5 sm:gap-4"
              >
                <div className="group flex flex-col items-center justify-center rounded-[24px] bg-[#FFF9F0] p-4 border border-[#151A3D]/8 transition-transform duration-200 hover:-translate-y-1">
                  <ToyIllustration kind="car" className="h-20 w-24 sm:h-24 sm:w-28" />
                  <span className="mt-1 text-xs font-bold text-[#151A3D]">RC & Ride-On Cars</span>
                </div>

                <div className="group flex flex-col items-center justify-center rounded-[24px] bg-[#E6F6FC] p-4 border border-[#151A3D]/8 transition-transform duration-200 hover:-translate-y-1">
                  <ToyIllustration kind="drone" className="h-20 w-24 sm:h-24 sm:w-28" />
                  <span className="mt-1 text-xs font-bold text-[#151A3D]">Mini Drones</span>
                </div>

                <div className="group flex flex-col items-center justify-center rounded-[24px] bg-[#FFEBE8] p-4 border border-[#151A3D]/8 transition-transform duration-200 hover:-translate-y-1">
                  <ToyIllustration kind="teddy" className="h-20 w-24 sm:h-24 sm:w-28" />
                  <span className="mt-1 text-xs font-bold text-[#151A3D]">Newborn & Plush</span>
                </div>

                <div className="group flex flex-col items-center justify-center rounded-[24px] bg-[#FFF3D6] p-4 border border-[#151A3D]/8 transition-transform duration-200 hover:-translate-y-1">
                  <ToyIllustration kind="jcb" className="h-20 w-24 sm:h-24 sm:w-28" />
                  <span className="mt-1 text-xs font-bold text-[#151A3D]">JCB & Builders</span>
                </div>
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-3 rounded-[22px] bg-[#151A3D] px-4 py-3 text-[#FFF9F0]">
                <div className="flex items-center gap-3">
                  <ToyIllustration kind="hoverboard" className="h-12 w-16 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#FFC83D]">Hoverboards · Dirt Bikes</p>
                    <p className="text-xs text-[#FFF9F0]/80">Hot Wheels · Educational Kits</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Cue */}
        <div className="mt-10 flex justify-center">
          <a
            href="#categories"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#5A5F7A] hover:text-[#151A3D] transition-colors"
          >
            <span>{t.scrollCue}</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Slow Marquee Strip of Category Names */}
      <div className="mt-8 border-y border-[#151A3D]/10 bg-[#F4EFE6] py-3.5 overflow-hidden">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[...CATEGORIES, ...CATEGORIES].map((cat, idx) => (
            <span
              key={`${cat.id}-${idx}`}
              className="mx-6 inline-flex items-center gap-4 font-display text-sm sm:text-base font-bold text-[#151A3D] whitespace-nowrap"
            >
              <span>{lang === "MR" ? cat.titleMr : cat.title}</span>
              <span aria-hidden="true" className="text-[#FF6B57]">
                ◆
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
