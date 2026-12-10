import { Car, ExternalLink, MapPin, MessageCircle, X } from "lucide-react";
import { useRef, useState } from "react";
import { ImagePlaceholder } from "../components/ImagePlaceholder";
import { Section } from "../components/Section";
import { useFocusTrap } from "../hooks/useFocusTrap";
import { COPY, SHOWROOM_GALLERY, SITE_CONFIG, buildWhatsAppUrl } from "../data/site";
import { trackEvent } from "../lib/analytics";
import type { GallerySlot, Language } from "../types";

interface VisitShowroomSectionProps {
  lang: Language;
  onOpenEnquiryModal: () => void;
}

export function VisitShowroomSection({ lang, onOpenEnquiryModal }: VisitShowroomSectionProps) {
  const t = COPY[lang];
  const [lightboxItem, setLightboxItem] = useState<GallerySlot | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);

  useFocusTrap(Boolean(lightboxItem), lightboxRef, () => setLightboxItem(null));

  return (
    <Section
      id="visit-store"
      eyebrow={t.sec07Eyebrow}
      title={t.sec07Title}
      description="Families describe our Adgaon showroom as a large, clean, well-organised space with polite, patient staff who take time to help you pick the right toy or gift."
      surface="cloud"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Gallery with Lightbox */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {SHOWROOM_GALLERY.map((slot, idx) => (
            <button
              key={slot.id}
              type="button"
              onClick={() => setLightboxItem(slot)}
              className={`group text-left rounded-[26px] border border-[#151A3D]/10 bg-[#FFF9F0] p-3 cursor-pointer transition-transform duration-200 hover:-translate-y-1 ${
                idx === 0 ? "sm:col-span-2" : ""
              }`}
            >
              <ImagePlaceholder
                src={slot.imageSrc}
                alt={slot.title}
                illustration={slot.illustration}
                aspectClass={idx === 0 ? "aspect-[16/9]" : "aspect-[4/3]"}
                isPlaceholder={slot.isPlaceholder}
                placeholderLabel={slot.caption}
              />
              <div className="mt-2.5 flex items-center justify-between px-1">
                <span className="font-display text-base font-bold text-[#151A3D]">
                  {slot.title}
                </span>
                <span className="text-xs font-semibold text-[#5A5F7A]">View</span>
              </div>
            </button>
          ))}
        </div>

        {/* Store Practical Details */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-[28px] border border-[#151A3D]/10 bg-[#FFF9F0] p-6 sm:p-7 space-y-5">
            <div>
              <p className="text-xs font-bold tracking-wider uppercase text-[#FF6B57]">
                Landmark & Address
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#151A3D]">
                {SITE_CONFIG.address.landmark}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5A5F7A]">
                {SITE_CONFIG.address.full}
              </p>
            </div>

            <div className="border-t border-[#151A3D]/10 pt-4">
              <div className="flex items-start gap-3">
                <Car className="mt-0.5 h-5 w-5 shrink-0 text-[#5CC3E8]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-[#151A3D]">Parking Note</p>
                  <p className="mt-0.5 text-sm text-[#5A5F7A]">{SITE_CONFIG.address.parkingNote}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#151A3D]/10 pt-4">
              <p className="text-sm font-bold text-[#151A3D]">
                Looking for a specific toy? Message us on WhatsApp before you visit.
              </p>
              <p className="mt-1 text-sm text-[#5A5F7A]">
                Our staff can check current shelf stock and help compare models for your child&apos;s
                age.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={SITE_CONFIG.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("cta_click", { target: "showroom_directions" })}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#151A3D] px-5 py-2.5 text-sm font-bold text-[#FFF9F0] hover:bg-[#1f2654] transition-colors"
              >
                <MapPin className="h-4 w-4 text-[#FFC83D]" aria-hidden="true" />
                Get Directions
                <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsAppUrl(
                  `Hello ${SITE_CONFIG.brandName}, I'm planning to visit your Adgaon showroom. Is a specific toy in stock?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { source: "visit_showroom" })}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#FFC83D] px-5 py-2.5 text-sm font-bold text-[#151A3D] hover:bg-[#f7bd26] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Message Before Visiting
              </a>
            </div>

            <button
              type="button"
              onClick={onOpenEnquiryModal}
              className="text-xs font-bold text-[#151A3D] underline decoration-[#151A3D]/30 underline-offset-4 hover:decoration-[#FF6B57] cursor-pointer"
            >
              Or open the quick enquiry form
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#151A3D]/85 p-4 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-2xl rounded-[28px] bg-[#FFF9F0] p-4 sm:p-6 shadow-2xl">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h4 className="font-display text-lg font-bold text-[#151A3D]">
                {lightboxItem.title}
              </h4>
              <button
                type="button"
                aria-label="Close gallery preview"
                onClick={() => setLightboxItem(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#151A3D]/15 bg-white text-[#151A3D] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <ImagePlaceholder
              src={lightboxItem.imageSrc}
              alt={lightboxItem.title}
              illustration={lightboxItem.illustration}
              aspectClass="aspect-[16/10]"
              isPlaceholder={lightboxItem.isPlaceholder}
              placeholderLabel={lightboxItem.caption}
            />
          </div>
        </div>
      )}
    </Section>
  );
}
