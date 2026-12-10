import { Heart, MessageCircle, Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { ImagePlaceholder } from "../components/ImagePlaceholder";
import { Section } from "../components/Section";
import { useMotionPreferences } from "../hooks/useMotionPreferences";
import {
  CATEGORIES,
  COPY,
  PLACEHOLDER_PRODUCTS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "../data/site";
import { trackEvent } from "../lib/analytics";
import type { AgeGroup, CategoryId, Language, PriceBand } from "../types";

interface ToyCatalogSectionProps {
  lang: Language;
  selectedCategory: CategoryId | "all";
  onChangeCategory: (category: CategoryId | "all") => void;
  isWishlisted: (id: string) => boolean;
  onToggleWishlist: (id: string) => void;
  onOpenWishlist: () => void;
  wishlistCount: number;
}

const AGE_FILTERS: Array<{ value: AgeGroup | "all"; label: string }> = [
  { value: "all", label: "All ages" },
  { value: "0-2", label: "0–2 yrs" },
  { value: "3-5", label: "3–5 yrs" },
  { value: "6-9", label: "6–9 yrs" },
  { value: "10+", label: "10+ yrs" },
];

const PRICE_FILTERS: Array<{ value: PriceBand | "all"; label: string }> = [
  { value: "all", label: "Any budget" },
  { value: "under-1000", label: "Under ₹1,000" },
  { value: "1000-2500", label: "₹1,000 – ₹2,500" },
  { value: "2500-6000", label: "₹2,500 – ₹6,000" },
  { value: "6000-plus", label: "₹6,000+" },
];

export function ToyCatalogSection({
  lang,
  selectedCategory,
  onChangeCategory,
  isWishlisted,
  onToggleWishlist,
  onOpenWishlist,
  wishlistCount,
}: ToyCatalogSectionProps) {
  const t = COPY[lang];
  const { disableHeavyEffects } = useMotionPreferences();
  const [selectedAge, setSelectedAge] = useState<AgeGroup | "all">("all");
  const [selectedPrice, setSelectedPrice] = useState<PriceBand | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PLACEHOLDER_PRODUCTS.filter((item) => {
      if (selectedCategory !== "all" && item.categoryId !== selectedCategory) return false;
      if (selectedAge !== "all" && item.ageGroup !== selectedAge) return false;
      if (selectedPrice !== "all" && item.priceBand !== selectedPrice) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.categoryLabel.toLowerCase().includes(q) &&
        !item.shortNote.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, selectedAge, selectedPrice, searchQuery]);

  const resetFilters = () => {
    onChangeCategory("all");
    setSelectedAge("all");
    setSelectedPrice("all");
    setSearchQuery("");
  };

  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedAge !== "all" ||
    selectedPrice !== "all" ||
    searchQuery.trim().length > 0;

  return (
    <Section
      id="catalog"
      eyebrow={t.sec02Eyebrow}
      title={t.sec02Title}
      description="Sample catalog listings below show the kinds of toys stocked at our showroom. Availability and prices are confirmed on WhatsApp — no online payment required."
      surface="cloud"
      headerRight={
        <button
          type="button"
          onClick={onOpenWishlist}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-[#151A3D]/15 bg-white px-4 py-2 text-sm font-bold text-[#151A3D] hover:border-[#151A3D] transition-colors cursor-pointer whitespace-nowrap"
        >
          <Heart
            className={`h-4 w-4 ${wishlistCount > 0 ? "fill-[#FF6B57] text-[#FF6B57]" : "text-[#5A5F7A]"}`}
            aria-hidden="true"
          />
          <span>
            My Wishlist (<span className="tabular-nums">{wishlistCount}</span>)
          </span>
        </button>
      }
    >
      {/* Filter Toolbar */}
      <div className="mb-8 rounded-[28px] border border-[#151A3D]/10 bg-[#FFF9F0] p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-12 md:items-center">
          {/* Search */}
          <div className="relative md:col-span-5">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A5F7A]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search RC car, Hot Wheels, JCB, teddy..."
              aria-label="Search sample toys"
              className="h-11 w-full rounded-xl border border-[#151A3D]/15 bg-white pl-10 pr-4 text-sm text-[#151A3D] placeholder:text-[#5A5F7A]/70"
            />
          </div>

          {/* Age Filter */}
          <div className="md:col-span-3">
            <label htmlFor="catalog-age" className="sr-only">
              Filter by age group
            </label>
            <select
              id="catalog-age"
              value={selectedAge}
              onChange={(e) => setSelectedAge(e.target.value as AgeGroup | "all")}
              className="h-11 w-full rounded-xl border border-[#151A3D]/15 bg-white px-3.5 text-sm font-semibold text-[#151A3D]"
            >
              {AGE_FILTERS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  Age: {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Price Band Filter */}
          <div className="md:col-span-3">
            <label htmlFor="catalog-price" className="sr-only">
              Filter by price band
            </label>
            <select
              id="catalog-price"
              value={selectedPrice}
              onChange={(e) => setSelectedPrice(e.target.value as PriceBand | "all")}
              className="h-11 w-full rounded-xl border border-[#151A3D]/15 bg-white px-3.5 text-sm font-semibold text-[#151A3D]"
            >
              {PRICE_FILTERS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  Budget: {opt.label}
                </option>
              ))}
            </select>
          </div>

          {hasActiveFilters && (
            <div className="md:col-span-1 flex justify-end">
              <button
                type="button"
                onClick={resetFilters}
                aria-label="Reset filters"
                className="inline-flex h-11 items-center gap-1 rounded-xl border border-[#151A3D]/15 bg-white px-3 text-xs font-bold text-[#151A3D] hover:bg-[#F4EFE6] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>
          )}
        </div>

        {/* Category Segmented Tabs */}
        <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1">
          <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#5A5F7A]" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onChangeCategory("all")}
            className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === "all"
                ? "bg-[#151A3D] text-[#FFF9F0]"
                : "bg-white text-[#5A5F7A] border border-[#151A3D]/10 hover:text-[#151A3D]"
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onChangeCategory(cat.id)}
              className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-[#151A3D] text-[#FFF9F0]"
                  : "bg-white text-[#5A5F7A] border border-[#151A3D]/10 hover:text-[#151A3D]"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-[28px] border border-[#151A3D]/10 bg-[#FFF9F0] p-10 text-center">
          <p className="font-display text-xl font-bold text-[#151A3D]">
            No sample items match those filters
          </p>
          <p className="mt-2 text-sm text-[#5A5F7A]">
            Our showroom carries thousands of toys beyond these sample cards — ask us directly on
            WhatsApp or reset your filters.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[44px] rounded-2xl border border-[#151A3D]/20 px-5 py-2 text-sm font-bold text-[#151A3D] hover:bg-[#F4EFE6] cursor-pointer"
            >
              Show All Sample Toys
            </button>
            <a
              href={buildWhatsAppUrl(
                `Hello ${SITE_CONFIG.brandName}, I'm looking for "${searchQuery || "a specific toy"}" — do you have it in stock?`
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { source: "catalog_empty_search" })}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#FFC83D] px-5 py-2 text-sm font-bold text-[#151A3D]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask Store on WhatsApp
            </a>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const saved = isWishlisted(product.id);
            const waUrl = buildWhatsAppUrl(
              `Hello ${SITE_CONFIG.brandName}, is "${product.name}" (Category: ${product.categoryLabel}, Age: ${product.ageGroup}) currently available in your Adgaon showroom? Please share current options & price.`
            );

            return (
              <article
                key={product.id}
                className={`group flex flex-col justify-between rounded-[28px] border border-[#151A3D]/10 bg-[#FFF9F0] p-4 transition-transform duration-200 ease-out ${
                  disableHeavyEffects ? "" : "hover:-translate-y-1 hover:rotate-[0.4deg] hover:shadow-md"
                }`}
              >
                <div>
                  <div className="relative">
                    <ImagePlaceholder
                      src={product.imageSrc}
                      alt={product.name}
                      illustration={product.illustration}
                      isPlaceholder={product.isPlaceholder}
                      placeholderLabel="Sample item · Confirm exact model & price"
                    />
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                      aria-pressed={saved}
                      className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#151A3D] shadow-sm border border-[#151A3D]/10 hover:scale-105 transition-transform cursor-pointer"
                    >
                      <Heart
                        className={`h-4 w-4 ${saved ? "fill-[#FF6B57] text-[#FF6B57]" : "text-[#151A3D]"}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Unboxed clean metadata */}
                  <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#5A5F7A]">
                    <span>{product.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>Age {product.ageGroup}</span>
                  </div>

                  <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[#151A3D]">
                    {product.name}
                  </h3>

                  <p className="mt-1.5 text-sm leading-relaxed text-[#5A5F7A]">
                    {product.shortNote}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#151A3D]/8 pt-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-[#151A3D] tabular-nums">
                      {product.priceDisplay}
                    </span>
                    <span className="text-xs font-medium text-[#5A5F7A]">
                      {product.availabilityNote}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("whatsapp_click", {
                          source: "catalog_card",
                          productId: product.id,
                        })
                      }
                      className="flex-1 inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#FFC83D] px-4 py-2 text-xs sm:text-sm font-bold text-[#151A3D] hover:bg-[#f7bd26] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Enquire on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      className={`min-h-[42px] rounded-xl px-3.5 py-2 text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                        saved
                          ? "border-[#FF6B57] bg-[#FFEBE8] text-[#151A3D]"
                          : "border-[#151A3D]/15 bg-white text-[#151A3D] hover:bg-[#F4EFE6]"
                      }`}
                    >
                      {saved ? "Saved" : "Wishlist"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <p className="mt-6 text-center text-xs font-medium text-[#5A5F7A]">
        Availability and prices are confirmed on WhatsApp. Placeholder cards represent showroom categories.
      </p>
    </Section>
  );
}
