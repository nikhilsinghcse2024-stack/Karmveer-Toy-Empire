import { Menu, MessageCircle, Phone, Clock, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BrandMark } from "../components/BrandMark";
import { useFocusTrap } from "../hooks/useFocusTrap";
import { COPY, SITE_CONFIG, buildWhatsAppUrl } from "../data/site";
import { trackEvent } from "../lib/analytics";
import { getStoreOpenStatus } from "../lib/storeHours";
import type { Language } from "../types";

interface HeaderNavProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onNavigateSection: (id: string) => void;
}

export function HeaderNav({ lang, onToggleLang, onNavigateSection }: HeaderNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(() => getStoreOpenStatus().isOpen);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const t = COPY[lang];

  useFocusTrap(mobileMenuOpen, drawerRef, () => setMobileMenuOpen(false));

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIsOpenNow(getStoreOpenStatus().isOpen);
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const navItems = [
    { id: "catalog", label: t.navToys },
    { id: "gift-finder", label: t.navGiftFinder },
    { id: "play-zone", label: t.navPlay },
    { id: "visit-store", label: t.navVisit },
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(id);
  };

  const waHref = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brandName}, I would like to enquire about toys at your Adgaon, Nashik showroom.`
  );

  return (
    <>
      {/* Slim Top Bar */}
      <div className="bg-[#151A3D] text-[#FFF9F0] text-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href={SITE_CONFIG.phoneHref}
              onClick={() => trackEvent("cta_click", { target: "topbar_call" })}
              className="inline-flex items-center gap-1.5 font-medium text-[#FFF9F0] hover:text-[#FFC83D] transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="h-3.5 w-3.5 text-[#FFC83D]" aria-hidden="true" />
              <span className="tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <span className="hidden sm:inline text-[#FFF9F0]/35" aria-hidden="true">
              ·
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[#FFF9F0]/85 whitespace-nowrap">
              <Clock className="h-3.5 w-3.5 text-[#7DD3B0]" aria-hidden="true" />
              <span>
                {isOpenNow ? `${t.openNow} · ${t.until9pm}` : `${t.closedNow} · ${t.opensAt10am}`}
              </span>
            </span>
          </div>

          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center rounded-md bg-white/10 p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => onToggleLang("EN")}
              className={`px-2 py-0.5 rounded text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                lang === "EN"
                  ? "bg-[#FFC83D] text-[#151A3D]"
                  : "text-[#FFF9F0]/80 hover:text-white"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang("MR")}
              className={`px-2 py-0.5 rounded text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                lang === "MR"
                  ? "bg-[#FFC83D] text-[#151A3D]"
                  : "text-[#FFF9F0]/80 hover:text-white"
              }`}
            >
              मराठी
            </button>
          </div>
        </div>
      </div>

      {/* Floating Glass Navbar */}
      <header className="sticky top-0 z-40 px-3 pt-2.5 sm:px-6 lg:px-8 pointer-events-none">
        <div className="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-2 sm:gap-3 md:gap-8 rounded-full border border-[#151A3D]/10 bg-[#FFF9F0]/88 px-2.5 py-1.5 sm:px-4 sm:py-2 shadow-[0_8px_28px_rgba(21,26,61,0.08)] backdrop-blur-md">
          {/* Zone 1: Brand mark pill + stacked mobile title / single-line desktop wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            aria-label={`${SITE_CONFIG.brandName} Home`}
            className="flex items-center gap-2 sm:gap-2.5 shrink-0 rounded-full focus-visible:outline-offset-4"
          >
            <BrandMark size={44} />
            <span className="flex flex-col font-display text-[11px] font-extrabold leading-[1.02] tracking-tight text-[#151A3D] md:hidden">
              {SITE_CONFIG.brandName.split(" ").map((word, idx) => (
                <span key={idx}>{word}</span>
              ))}
            </span>
            <span className="hidden md:inline font-display text-lg font-bold tracking-tight text-[#151A3D] whitespace-nowrap shrink-0">
              {SITE_CONFIG.brandName}
            </span>
          </a>

          {/* Zone 2: Desktop nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-[15px] font-semibold text-[#5A5F7A]"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className="relative py-1 hover:text-[#151A3D] transition-colors whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:scale-x-0 after:bg-[#FF6B57] after:transition-transform hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action (+ compact mobile menu button) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { source: "navbar" })}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#FFC83D] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-[#151A3D] shadow-xs hover:bg-[#f7bd26] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden xs:inline sm:inline">{t.whatsappEnquiry}</span>
              <span className="xs:hidden sm:hidden">WhatsApp</span>
            </a>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#151A3D]/12 bg-white text-[#151A3D] hover:bg-[#F4EFE6] transition-colors cursor-pointer shrink-0"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#151A3D] p-6 text-[#FFF9F0] md:hidden"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BrandMark size={44} />
              <span className="font-display text-lg font-bold tracking-tight">
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-[#FFF9F0] hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-3" aria-label="Mobile links">
            {[
              { id: "categories", label: "01 · Shop by Category" },
              { id: "catalog", label: `02 · ${t.navToys}` },
              { id: "gift-finder", label: `03 · ${t.navGiftFinder}` },
              { id: "play-zone", label: `04 · ${t.navPlay}` },
              { id: "collectors", label: "05 · Collectors' Corner" },
              { id: "birthdays", label: "06 · Birthdays & Bulk" },
              { id: "visit-store", label: `07 · ${t.navVisit}` },
              { id: "faq", label: "11 · FAQ" },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className="rounded-2xl px-4 py-3 font-display text-2xl font-bold text-[#FFF9F0] hover:bg-white/10 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="space-y-3 border-t border-white/15 pt-5">
            <p className="text-sm text-[#FFF9F0]/75">{SITE_CONFIG.address.full}</p>
            <div className="flex gap-3">
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex-1 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-white/25 px-4 py-2.5 text-sm font-bold text-[#FFF9F0]"
              >
                <Phone className="h-4 w-4 text-[#FFC83D]" aria-hidden="true" />
                {t.callLabel}
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { source: "mobile_menu" })}
                className="flex-1 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#FFC83D] px-4 py-2.5 text-sm font-bold text-[#151A3D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
