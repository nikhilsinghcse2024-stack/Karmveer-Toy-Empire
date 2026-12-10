import { Heart, MessageCircle, Phone } from "lucide-react";
import { COPY, SITE_CONFIG, buildWhatsAppUrl } from "../data/site";
import { trackEvent } from "../lib/analytics";
import type { Language } from "../types";

interface MobileStickyControlsProps {
  lang: Language;
  wishlistCount: number;
  onOpenWishlist: () => void;
}

export function MobileStickyControls({
  lang,
  wishlistCount,
  onOpenWishlist,
}: MobileStickyControlsProps) {
  const t = COPY[lang];
  const waHref = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brandName}, I'd like to ask about toys at your Adgaon showroom.`
  );

  return (
    <>
      {/* Desktop Floating Wishlist + WhatsApp Pill Stack */}
      <div className="fixed bottom-5 right-5 z-30 hidden md:flex items-center gap-2.5">
        {wishlistCount > 0 && (
          <button
            type="button"
            onClick={onOpenWishlist}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-[#151A3D]/15 bg-[#FFF9F0] px-4 text-sm font-bold text-[#151A3D] shadow-lg hover:bg-white cursor-pointer"
          >
            <Heart className="h-4 w-4 fill-[#FF6B57] text-[#FF6B57]" aria-hidden="true" />
            <span className="tabular-nums">{wishlistCount}</span>
          </button>
        )}

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          onClick={() => trackEvent("whatsapp_click", { source: "floating_button" })}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-[#FFC83D] px-5 text-sm font-bold text-[#151A3D] shadow-lg border border-[#151A3D]/15 hover:bg-[#f7bd26] transition-transform hover:-translate-y-0.5"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Mobile Compact Sticky Bottom Bar (h-14 keeps total sticky height <= 15% of mobile viewport) */}
      <nav
        aria-label="Quick contact bar"
        className="fixed inset-x-0 bottom-0 z-30 flex h-14 items-center border-t border-[#151A3D]/12 bg-[#FFF9F0]/95 backdrop-blur-md md:hidden"
      >
        <a
          href={SITE_CONFIG.phoneHref}
          onClick={() => trackEvent("cta_click", { target: "mobile_bottom_call" })}
          className="flex flex-1 h-full items-center justify-center gap-1.5 text-xs font-bold text-[#151A3D] border-r border-[#151A3D]/10"
        >
          <Phone className="h-4 w-4 text-[#151A3D]" aria-hidden="true" />
          <span>{t.callLabel}</span>
        </a>

        <button
          type="button"
          onClick={onOpenWishlist}
          className="flex flex-1 h-full items-center justify-center gap-1.5 text-xs font-bold text-[#151A3D] border-r border-[#151A3D]/10 cursor-pointer"
        >
          <Heart
            className={`h-4 w-4 ${wishlistCount > 0 ? "fill-[#FF6B57] text-[#FF6B57]" : "text-[#151A3D]"}`}
            aria-hidden="true"
          />
          <span>
            {t.wishlistLabel} (<span className="tabular-nums">{wishlistCount}</span>)
          </span>
        </button>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { source: "mobile_bottom_bar" })}
          className="flex flex-1 h-full items-center justify-center gap-1.5 bg-[#FFC83D] text-xs font-extrabold text-[#151A3D]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>{t.whatsappShort}</span>
        </a>
      </nav>
    </>
  );
}
