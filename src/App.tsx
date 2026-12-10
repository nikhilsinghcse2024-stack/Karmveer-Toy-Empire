import Lenis from "lenis";
import { useCallback, useEffect, useState } from "react";
import { EnquiryModal } from "./components/EnquiryModal";
import { MobileStickyControls } from "./components/MobileStickyControls";
import { SectionDivider } from "./components/ToyIllustrations";
import { WishlistDrawer } from "./components/WishlistDrawer";
import { useMotionPreferences } from "./hooks/useMotionPreferences";
import { useWishlist } from "./hooks/useWishlist";
import { BirthdaysBulkSection } from "./sections/BirthdaysBulkSection";
import { CategoryBentoSection } from "./sections/CategoryBentoSection";
import { CollectorsCornerSection } from "./sections/CollectorsCornerSection";
import { CommunityFaqLocationFooter } from "./sections/CommunityFaqLocationFooter";
import { CustomerVoicesSection } from "./sections/CustomerVoicesSection";
import { GiftFinderSection } from "./sections/GiftFinderSection";
import { HeaderNav } from "./sections/HeaderNav";
import { HeroSection } from "./sections/HeroSection";
import { PlayZoneSection } from "./sections/PlayZoneSection";
import { ToyCatalogSection } from "./sections/ToyCatalogSection";
import { VisitShowroomSection } from "./sections/VisitShowroomSection";
import { WhyFamiliesSection } from "./sections/WhyFamiliesSection";
import type { CategoryId, Language } from "./types";

export default function App() {
  const { disableHeavyEffects } = useMotionPreferences();
  const [lang, setLang] = useState<Language>("EN");
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | "all">("all");
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);

  const { wishlistIds, count, isWishlisted, toggleItem, removeItem, clearWishlist } =
    useWishlist();

  // Smooth scrolling via Lenis (disabled automatically on mobile / reduced motion)
  useEffect(() => {
    if (disableHeavyEffects) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [disableHeavyEffects]);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleCategorySelect = useCallback(
    (categoryId: CategoryId) => {
      setSelectedCategory(categoryId);
      scrollToSection("catalog");
    },
    [scrollToSection]
  );

  return (
    <div className="relative min-h-screen bg-[#FFF9F0] text-[#151A3D]">
      {/* Subtle low-opacity paper-grain texture */}
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none fixed inset-0 z-10 opacity-[0.025]"
      />

      <div className="relative z-20">
        <HeaderNav
          lang={lang}
          onToggleLang={setLang}
          onNavigateSection={scrollToSection}
        />

        <main>
          <HeroSection lang={lang} onExploreClick={() => scrollToSection("catalog")} />

          <CategoryBentoSection lang={lang} onSelectCategory={handleCategorySelect} />

          <div className="bg-[#FFF9F0]">
            <SectionDivider fillHex="#F4EFE6" />
          </div>

          <ToyCatalogSection
            lang={lang}
            selectedCategory={selectedCategory}
            onChangeCategory={setSelectedCategory}
            isWishlisted={isWishlisted}
            onToggleWishlist={toggleItem}
            onOpenWishlist={() => setWishlistOpen(true)}
            wishlistCount={count}
          />

          <div className="bg-[#F4EFE6]">
            <SectionDivider fillHex="#FFF9F0" />
          </div>

          <GiftFinderSection lang={lang} onJumpToCategory={handleCategorySelect} />

          <div className="bg-[#FFF9F0]">
            <SectionDivider fillHex="#F4EFE6" />
          </div>

          <PlayZoneSection lang={lang} />

          <div className="bg-[#F4EFE6]">
            <SectionDivider fillHex="#151A3D" />
          </div>

          <CollectorsCornerSection lang={lang} />

          <div className="bg-[#151A3D]">
            <SectionDivider fillHex="#FFF9F0" />
          </div>

          <BirthdaysBulkSection lang={lang} />

          <div className="bg-[#FFF9F0]">
            <SectionDivider fillHex="#F4EFE6" />
          </div>

          <VisitShowroomSection
            lang={lang}
            onOpenEnquiryModal={() => setEnquiryModalOpen(true)}
          />

          <div className="bg-[#F4EFE6]">
            <SectionDivider fillHex="#FFF9F0" />
          </div>

          <WhyFamiliesSection lang={lang} />

          <div className="bg-[#FFF9F0]">
            <SectionDivider fillHex="#151A3D" />
          </div>

          <CustomerVoicesSection lang={lang} />

          <div className="bg-[#151A3D]">
            <SectionDivider fillHex="#FFF9F0" />
          </div>

          <CommunityFaqLocationFooter
            lang={lang}
            onNavigateSection={scrollToSection}
          />
        </main>
      </div>

      <WishlistDrawer
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistIds={wishlistIds}
        onRemoveItem={removeItem}
        onClear={clearWishlist}
      />

      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
      />

      <MobileStickyControls
        lang={lang}
        wishlistCount={count}
        onOpenWishlist={() => setWishlistOpen(true)}
      />
    </div>
  );
}
