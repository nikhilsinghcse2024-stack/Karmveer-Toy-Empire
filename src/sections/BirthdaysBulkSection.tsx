import { Check, Package } from "lucide-react";
import { EnquiryForm } from "../components/EnquiryForm";
import { ImagePlaceholder } from "../components/ImagePlaceholder";
import { Section } from "../components/Section";
import { COPY, GIFT_PACKAGES } from "../data/site";
import type { Language } from "../types";

interface BirthdaysBulkSectionProps {
  lang: Language;
}

export function BirthdaysBulkSection({ lang }: BirthdaysBulkSectionProps) {
  const t = COPY[lang];

  return (
    <Section
      id="birthdays"
      eyebrow={t.sec06Eyebrow}
      title={t.sec06Title}
      description="Planning a birthday party, school event, or family celebration? Share your count and per-gift budget below — package details are sample guides to confirm with the store."
      surface="ivory"
    >
      <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-start">
        {/* Package Cards */}
        <div className="min-w-0 space-y-4 sm:space-y-5 lg:col-span-6">
          {GIFT_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded-[24px] sm:rounded-[28px] border border-[#151A3D]/10 bg-[#F4EFE6] p-4 sm:p-6"
            >
              <div className="grid gap-3.5 sm:gap-5 sm:grid-cols-12 sm:items-center">
                {pkg.imageSrc && (
                  <div className="sm:col-span-5">
                    <ImagePlaceholder
                      src={pkg.imageSrc}
                      alt={pkg.title}
                      illustration="hamper"
                      aspectClass="aspect-[16/10] sm:aspect-[4/3]"
                      isPlaceholder={pkg.isPlaceholder}
                      placeholderLabel="Sample hamper · Confirm with store"
                    />
                  </div>
                )}

                <div className={pkg.imageSrc ? "min-w-0 sm:col-span-7" : "min-w-0 sm:col-span-12"}>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-bold text-[#5A5F7A]">
                    <span className="inline-flex items-center gap-1 text-[#FF6B57]">
                      <Package className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {pkg.occasion}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{pkg.suggestedCount}</span>
                  </div>

                  <h3 className="mt-1.5 font-display text-lg sm:text-xl font-bold leading-snug text-[#151A3D]">
                    {pkg.title}
                  </h3>

                  <p className="mt-1 text-xs font-bold text-[#151A3D]">{pkg.priceNote}</p>

                  <ul className="mt-2.5 sm:mt-3 space-y-1.5">
                    {pkg.highlights.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2 text-sm leading-snug text-[#5A5F7A]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3B0]"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Inline Enquiry Form */}
        <div className="min-w-0 rounded-[24px] sm:rounded-[28px] border border-[#151A3D]/10 bg-[#F4EFE6] p-4 sm:p-8 lg:col-span-6">
          <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#FF6B57]">
            Direct Store Enquiry
          </p>
          <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold leading-snug text-[#151A3D]">
            Request birthday, return gift, or toy availability details
          </h3>
          <div className="mt-4 sm:mt-5">
            <EnquiryForm defaultType="Return gifts" />
          </div>
        </div>
      </div>
    </Section>
  );
}
