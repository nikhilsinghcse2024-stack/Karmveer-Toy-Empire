import { HeartHandshake, Layers, Sparkles, Tag } from "lucide-react";
import { Section } from "../components/Section";
import { COPY, SITE_CONFIG } from "../data/site";
import type { Language } from "../types";

interface WhyFamiliesSectionProps {
  lang: Language;
}

const PILLARS = [
  {
    title: "Wide Variety for All Ages",
    description:
      "From newborn essentials, rattles, and soft plush to educational games, RC cars, electric ride-ons, and Hot Wheels collectibles.",
    tint: "#FFF3D6",
    Icon: Layers,
  },
  {
    title: "A Large, Clean Showroom",
    description:
      "Spacious, neatly organised aisles in Adgaon where families can browse comfortably without feeling rushed or crowded.",
    tint: "#E6F6FC",
    Icon: Sparkles,
  },
  {
    title: "Helpful, Patient Staff",
    description:
      "Polite showroom team members who listen to your child's age and interests and help you choose a thoughtful gift.",
    tint: "#FFEBE8",
    Icon: HeartHandshake,
  },
  {
    title: "Reasonable Prices",
    description: `${SITE_CONFIG.startingPriceNote}. Options across everyday gifts, party packs, and milestone ride-on surprises.`,
    tint: "#E5F7F0",
    Icon: Tag,
  },
];

export function WhyFamiliesSection({ lang }: WhyFamiliesSectionProps) {
  const t = COPY[lang];

  return (
    <Section
      id="why-us"
      eyebrow={t.sec08Eyebrow}
      title={t.sec08Title}
      description="Every point below comes directly from what Nashik families share in their store reviews."
      surface="ivory"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map(({ title, description, tint, Icon }) => (
          <div
            key={title}
            className="flex flex-col justify-between rounded-[28px] border border-[#151A3D]/10 bg-white p-6"
          >
            <div>
              <div
                style={{ backgroundColor: tint }}
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl text-[#151A3D]"
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#151A3D]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5A5F7A]">{description}</p>
            </div>
          </div>
        ))}
      </div>

      {SITE_CONFIG.flags.showSafetyCertifications && (
        <p className="mt-6 text-center text-xs font-semibold text-[#5A5F7A]">
          Owner-verified product safety & standard markings available in store.
        </p>
      )}
    </Section>
  );
}
