import { ArrowRight, Gift, MessageCircle, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "../components/Button";
import { Section } from "../components/Section";
import { COPY, SITE_CONFIG, buildWhatsAppUrl } from "../data/site";
import { trackEvent } from "../lib/analytics";
import {
  fetchGiftIdeasWithOptionalAi,
  generateLocalGiftIdeas,
  type InterestType,
  type OccasionType,
  type RecipientType,
} from "../lib/giftFinder";
import type { AgeGroup, CategoryId, GiftIdea, Language, PriceBand } from "../types";

interface GiftFinderSectionProps {
  lang: Language;
  onJumpToCategory: (categoryId: CategoryId) => void;
}

const RECIPIENTS: RecipientType[] = ["Boy", "Girl", "Not sure"];
const AGES: Array<{ value: AgeGroup; label: string }> = [
  { value: "0-2", label: "0–2 yrs" },
  { value: "3-5", label: "3–5 yrs" },
  { value: "6-9", label: "6–9 yrs" },
  { value: "10+", label: "10+ yrs" },
];
const BUDGETS: Array<{ value: PriceBand; label: string }> = [
  { value: "under-1000", label: "Under ₹1,000" },
  { value: "1000-2500", label: "₹1,000 – ₹2,500" },
  { value: "2500-6000", label: "₹2,500 – ₹6,000" },
  { value: "6000-plus", label: "₹6,000+" },
];
const OCCASIONS: OccasionType[] = ["Birthday", "Return gift", "Festival", "Just because"];
const INTERESTS: InterestType[] = [
  "Vehicles",
  "Building",
  "Learning",
  "Outdoor",
  "Collectibles",
  "Soft toys",
];

export function GiftFinderSection({ lang, onJumpToCategory }: GiftFinderSectionProps) {
  const t = COPY[lang];
  const [recipient, setRecipient] = useState<RecipientType>("Not sure");
  const [age, setAge] = useState<AgeGroup>("3-5");
  const [budget, setBudget] = useState<PriceBand>("1000-2500");
  const [occasion, setOccasion] = useState<OccasionType>("Birthday");
  const [interests, setInterests] = useState<InterestType[]>(["Vehicles", "Building"]);
  const [loading, setLoading] = useState(false);
  const [ideas, setIdeas] = useState<GiftIdea[]>(() =>
    generateLocalGiftIdeas({
      recipient: "Not sure",
      age: "3-5",
      budget: "1000-2500",
      occasion: "Birthday",
      interests: ["Vehicles", "Building"],
    })
  );

  const toggleInterest = (item: InterestType) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleGenerate = async () => {
    setLoading(true);
    trackEvent("gift_finder_generate", { age, budget, occasion });

    const input = { recipient, age, budget, occasion, interests };
    const start = Date.now();
    const result = await fetchGiftIdeasWithOptionalAi(input);
    const elapsed = Date.now() - start;
    const minWait = Math.max(0, 900 - elapsed);

    window.setTimeout(() => {
      setIdeas(result);
      setLoading(false);
    }, minWait);
  };

  const budgetLabel = BUDGETS.find((b) => b.value === budget)?.label || budget;
  const whatsappMessage = [
    `Hello ${SITE_CONFIG.brandName}, here are gift ideas from your Gift Finder:`,
    `• For: ${recipient}, Age: ${age}, Occasion: ${occasion}, Budget: ${budgetLabel}`,
    `• Interests: ${interests.length > 0 ? interests.join(", ") : "Any"}`,
    "",
    "Suggested categories:",
    ...ideas.map((idea, idx) => `${idx + 1}. ${idea.categoryTitle} — ${idea.title}`),
    "",
    "Could you share current stock and price options?",
  ].join("\n");

  return (
    <Section
      id="gift-finder"
      eyebrow={t.sec03Eyebrow}
      title={t.sec03Title}
      description="Pick age, budget, and interests below to see tailored showroom categories. Ideas only — confirm stock and exact prices with our staff."
      surface="ivory"
    >
      <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-start">
        {/* Controls Panel */}
        <div className="rounded-[24px] sm:rounded-[28px] border border-[#151A3D]/10 bg-[#F4EFE6] p-4 sm:p-7 lg:col-span-5">
          <div className="space-y-4 sm:space-y-5">
            {/* Recipient */}
            <div>
              <span className="block text-xs font-bold tracking-wider uppercase text-[#5A5F7A]">
                Who is the gift for?
              </span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {RECIPIENTS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setRecipient(item)}
                    className={`min-h-[44px] rounded-xl px-2 sm:px-3 py-2 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      recipient === item
                        ? "bg-[#151A3D] text-[#FFF9F0]"
                        : "bg-white text-[#151A3D] border border-[#151A3D]/10 hover:bg-white/80"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Age */}
            <div>
              <span className="block text-xs font-bold tracking-wider uppercase text-[#5A5F7A]">
                Age group
              </span>
              <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {AGES.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setAge(item.value)}
                    className={`min-h-[44px] rounded-xl px-2.5 py-2 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      age === item.value
                        ? "bg-[#151A3D] text-[#FFF9F0]"
                        : "bg-white text-[#151A3D] border border-[#151A3D]/10 hover:bg-white/80"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Budget */}
            <div>
              <span className="block text-xs font-bold tracking-wider uppercase text-[#5A5F7A]">
                Budget band
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {BUDGETS.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setBudget(item.value)}
                    className={`min-h-[44px] rounded-xl px-2 sm:px-3 py-2 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      budget === item.value
                        ? "bg-[#151A3D] text-[#FFF9F0]"
                        : "bg-white text-[#151A3D] border border-[#151A3D]/10 hover:bg-white/80"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Occasion */}
            <div>
              <span className="block text-xs font-bold tracking-wider uppercase text-[#5A5F7A]">
                Occasion
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {OCCASIONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setOccasion(item)}
                    className={`min-h-[44px] rounded-xl px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      occasion === item
                        ? "bg-[#151A3D] text-[#FFF9F0]"
                        : "bg-white text-[#151A3D] border border-[#151A3D]/10 hover:bg-white/80"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div>
              <span className="block text-xs font-bold tracking-wider uppercase text-[#5A5F7A]">
                Interests (pick one or more)
              </span>
              <div className="mt-2 grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
                {INTERESTS.map((item) => {
                  const active = interests.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleInterest(item)}
                      className={`min-h-[44px] sm:min-h-[40px] rounded-xl px-3 sm:px-3.5 py-2 sm:py-1.5 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? "bg-[#FFC83D] text-[#151A3D] border border-[#151A3D]/20"
                          : "bg-white text-[#5A5F7A] border border-[#151A3D]/10 hover:text-[#151A3D]"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <Button
              type="button"
              variant="sunshine"
              size="lg"
              magnetic
              disabled={loading}
              onClick={handleGenerate}
              className="w-full"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {loading ? "Finding showroom ideas..." : "Suggest Gift Ideas"}
            </Button>
          </div>
        </div>

        {/* Results Panel */}
        <div className="min-w-0 lg:col-span-7">
          {loading ? (
            <div className="space-y-4" aria-live="polite" aria-busy="true">
              {[0, 1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  className="h-36 rounded-[24px] sm:rounded-[26px] border border-[#151A3D]/10 bg-[#F4EFE6] p-5 sm:p-6 placeholder-shimmer relative overflow-hidden"
                />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {ideas.map((idea, index) => (
                <div
                  key={`${idea.categoryId}-${index}`}
                  className="rounded-[24px] sm:rounded-[26px] border border-[#151A3D]/10 bg-white p-4 sm:p-6 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[#FF6B57]">
                      <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                      {idea.categoryTitle}
                    </span>
                    <button
                      type="button"
                      onClick={() => onJumpToCategory(idea.categoryId)}
                      className="inline-flex min-h-[36px] items-center gap-1 text-xs font-bold text-[#151A3D] hover:text-[#FF6B57] transition-colors cursor-pointer"
                    >
                      <span>View in catalog</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-[#151A3D]">
                    {idea.title}
                  </h3>

                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#5A5F7A]">
                    {idea.reason}
                  </p>

                  <p className="mt-3 border-t border-[#151A3D]/8 pt-3 text-xs sm:text-sm font-semibold text-[#151A3D]">
                    Why this works: <span className="font-normal text-[#5A5F7A]">{idea.whyItWorks}</span>
                  </p>
                </div>
              ))}

              <div className="rounded-[24px] sm:rounded-[26px] border border-[#151A3D]/10 bg-[#151A3D] p-5 sm:p-6 text-[#FFF9F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-display text-lg font-bold">
                    Ready to see what is on the shelf today?
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#FFF9F0]/75">
                    Ideas only. Ask the store about stock and prices.
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("whatsapp_click", { source: "gift_finder" })}
                  className="inline-flex w-full sm:w-auto min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#FFC83D] px-4 sm:px-5 py-2.5 text-center text-sm font-bold leading-snug text-[#151A3D] hover:bg-[#f7bd26] transition-colors shrink-0"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Send these ideas to the store on WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
