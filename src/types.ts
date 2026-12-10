export type Language = "EN" | "MR";

export type CategoryId =
  | "ride-on"
  | "rc-drones"
  | "bikes-hoverboards"
  | "jcb-construction"
  | "diecast-collectibles"
  | "educational-puzzles"
  | "newborn-essentials"
  | "gift-hampers";

export type AgeGroup = "0-2" | "3-5" | "6-9" | "10+";

export type PriceBand = "under-1000" | "1000-2500" | "2500-6000" | "6000-plus";

export type ToyIllustrationKind =
  | "car"
  | "rideon"
  | "drone"
  | "hoverboard"
  | "jcb"
  | "diecast"
  | "blocks"
  | "teddy"
  | "hamper"
  | "rocket"
  | "showroom";

export interface CategoryItem {
  id: CategoryId;
  title: string;
  titleMr: string;
  subtitle: string;
  ageHint: string;
  tintBg: string;
  accentColor: string;
  illustration: ToyIllustrationKind;
  bentoSpan: "wide" | "tall" | "standard";
  confirmedInStore: boolean;
}

export interface ProductItem {
  id: string;
  name: string;
  categoryId: CategoryId;
  categoryLabel: string;
  ageGroup: AgeGroup;
  priceBand: PriceBand;
  priceDisplay: string;
  shortNote: string;
  availabilityNote: string;
  illustration: ToyIllustrationKind;
  imageSrc?: string;
  isPlaceholder: boolean;
}

export interface CollectibleItem {
  id: string;
  name: string;
  seriesLabel: string;
  scaleLabel: string;
  note: string;
  accentHex: string;
  imageSrc?: string;
  isPlaceholder: boolean;
}

export interface GiftPackageItem {
  id: string;
  title: string;
  occasion: string;
  suggestedCount: string;
  priceNote: string;
  highlights: string[];
  imageSrc?: string;
  isPlaceholder: boolean;
}

export interface GallerySlot {
  id: string;
  title: string;
  caption: string;
  aspect: "16:9" | "4:3";
  illustration: ToyIllustrationKind;
  imageSrc?: string;
  isPlaceholder: boolean;
}

export interface ReviewItem {
  id: string;
  category: string;
  quote: string;
  reviewerName: string;
  rating: number;
  sourceLabel: string;
}

export interface InstagramSlot {
  id: string;
  title: string;
  formatLabel: string;
  caption: string;
  illustration: ToyIllustrationKind;
  tintBg: string;
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  isPlaceholderPolicy?: boolean;
}

export interface GiftIdea {
  categoryId: CategoryId;
  categoryTitle: string;
  title: string;
  reason: string;
  whyItWorks: string;
}
