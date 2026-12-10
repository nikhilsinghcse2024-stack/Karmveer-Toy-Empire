import { CATEGORIES } from "../data/site";
import type { AgeGroup, CategoryId, GiftIdea, PriceBand } from "../types";

export type RecipientType = "Boy" | "Girl" | "Not sure";
export type OccasionType = "Birthday" | "Return gift" | "Festival" | "Just because";
export type InterestType =
  | "Vehicles"
  | "Building"
  | "Learning"
  | "Outdoor"
  | "Collectibles"
  | "Soft toys";

export interface GiftFinderInput {
  recipient: RecipientType;
  age: AgeGroup;
  budget: PriceBand;
  occasion: OccasionType;
  interests: InterestType[];
}

interface CandidateRule {
  categoryId: CategoryId;
  title: string;
  ages: AgeGroup[];
  budgets: PriceBand[];
  interests: InterestType[];
  occasions: OccasionType[];
  reason: string;
  whyItWorks: string;
}

const CANDIDATES: CandidateRule[] = [
  {
    categoryId: "newborn-essentials",
    title: "Soft Rattles, Crib Mobiles & Tummy-Time Mats",
    ages: ["0-2"],
    budgets: ["under-1000", "1000-2500", "2500-6000"],
    interests: ["Soft toys", "Learning"],
    occasions: ["Birthday", "Festival", "Just because"],
    reason: "Gentle tactile fabrics, soothing sounds, and bright contrast patterns suited to early months.",
    whyItWorks: "Engages early sensory curiosity without overwhelming little hands.",
  },
  {
    categoryId: "ride-on",
    title: "Electric Ride-On Cars, Jeeps & Toddler Push Rides",
    ages: ["0-2", "3-5", "6-9"],
    budgets: ["2500-6000", "6000-plus"],
    interests: ["Vehicles", "Outdoor"],
    occasions: ["Birthday", "Festival"],
    reason: "A milestone showroom favourite — from toddler foot-to-floor push cars to parent-assisted electric ride-ons.",
    whyItWorks: "Turns driveway evenings and milestone birthdays into unforgettable outdoor play.",
  },
  {
    categoryId: "rc-drones",
    title: "Remote-Control Crawlers & Beginner Mini Drones",
    ages: ["3-5", "6-9", "10+"],
    budgets: ["under-1000", "1000-2500", "2500-6000"],
    interests: ["Vehicles", "Outdoor"],
    occasions: ["Birthday", "Festival", "Just because"],
    reason: "Responsive RC stunt cars for living rooms or guarded-propeller mini flyers for park days.",
    whyItWorks: "Builds hand-eye coordination and brings active, screen-free excitement.",
  },
  {
    categoryId: "bikes-hoverboards",
    title: "Play Dirt Bikes & Self-Balancing Hoverboards",
    ages: ["6-9", "10+"],
    budgets: ["2500-6000", "6000-plus"],
    interests: ["Outdoor", "Vehicles"],
    occasions: ["Birthday", "Festival"],
    reason: "Active wheeled adventures for older kids ready to balance, steer, and explore outdoors.",
    whyItWorks: "Encourages confident outdoor movement away from tablets and TVs.",
  },
  {
    categoryId: "jcb-construction",
    title: "JCB Excavators, Dumpers & Sandbox Construction Sets",
    ages: ["0-2", "3-5", "6-9"],
    budgets: ["under-1000", "1000-2500", "2500-6000"],
    interests: ["Vehicles", "Building"],
    occasions: ["Birthday", "Return gift", "Just because"],
    reason: "Movable digger arms, sturdy wheels, and imaginative site play that lasts for years.",
    whyItWorks: "Sparks storytelling and hands-on mechanical curiosity in every play session.",
  },
  {
    categoryId: "diecast-collectibles",
    title: "Hot Wheels, Matchbox & Metal Diecast Cars",
    ages: ["3-5", "6-9", "10+"],
    budgets: ["under-1000", "1000-2500"],
    interests: ["Collectibles", "Vehicles"],
    occasions: ["Birthday", "Return gift", "Festival", "Just because"],
    reason: "Pocket-sized metal castings, multi-car gift packs, and track starters for young collectors.",
    whyItWorks: "Easy to gift individually or in sets, and endlessly traded or displayed.",
  },
  {
    categoryId: "educational-puzzles",
    title: "Educational Games, STEM Kits & Logic Puzzles",
    ages: ["0-2", "3-5", "6-9", "10+"],
    budgets: ["under-1000", "1000-2500", "2500-6000"],
    interests: ["Learning", "Building"],
    occasions: ["Birthday", "Return gift", "Festival", "Just because"],
    reason: "Age-graded building blocks, magnetic tiles, board games, and brain-teasing puzzles.",
    whyItWorks: "Parents appreciate gifts that blend family game night with everyday learning.",
  },
  {
    categoryId: "gift-hampers",
    title: "Customised Toy & Return-Gift Hampers",
    ages: ["0-2", "3-5", "6-9", "10+"],
    budgets: ["under-1000", "1000-2500", "2500-6000", "6000-plus"],
    interests: ["Soft toys", "Building", "Learning", "Collectibles"],
    occasions: ["Birthday", "Return gift", "Festival"],
    reason: "Let our showroom team pair 2–4 small favourites neatly packed to match your exact budget.",
    whyItWorks: "Takes the guesswork out of gifting when you are shopping for a surprise or a full party.",
  },
];

export function generateLocalGiftIdeas(input: GiftFinderInput): GiftIdea[] {
  const categoryTitleMap = new Map(CATEGORIES.map((c) => [c.id, c.title]));

  const scored = CANDIDATES.map((rule) => {
    let score = 0;
    if (rule.ages.includes(input.age)) score += 4;
    if (rule.budgets.includes(input.budget)) score += 3;
    if (rule.occasions.includes(input.occasion)) score += 2;
    const interestMatches = input.interests.filter((i) => rule.interests.includes(i)).length;
    score += interestMatches * 3;
    if (input.occasion === "Return gift" && rule.categoryId === "gift-hampers") score += 3;
    if (input.age === "0-2" && rule.categoryId === "newborn-essentials") score += 4;
    return { rule, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const selected = scored.slice(0, 4).map(({ rule }) => {
    const recipientNote =
      input.recipient === "Not sure"
        ? "A versatile pick kids love."
        : `Tailored nicely for a ${input.recipient.toLowerCase()} aged ${input.age}.`;
    return {
      categoryId: rule.categoryId,
      categoryTitle: categoryTitleMap.get(rule.categoryId) || "Showroom Pick",
      title: rule.title,
      reason: `${rule.reason} ${recipientNote}`,
      whyItWorks: rule.whyItWorks,
    };
  });

  return selected;
}

export async function fetchGiftIdeasWithOptionalAi(
  input: GiftFinderInput
): Promise<GiftIdea[]> {
  const localIdeas = generateLocalGiftIdeas(input);

  const useGemini = import.meta.env.VITE_ENABLE_GEMINI_GIFT_FINDER === "true";
  if (!useGemini) {
    return localIdeas;
  }

  const categoryTitleMap = new Map(CATEGORIES.map((c) => [c.id, c.title]));

  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4000);
    const response = await fetch("/api/gift-finder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        ...input,
        allowedCategories: CATEGORIES.map((c) => ({ id: c.id, title: c.title })),
      }),
    });
    window.clearTimeout(timer);

    if (!response.ok) return localIdeas;
    const data = (await response.json()) as {
      fallback?: boolean;
      ideas?: Array<{
        categoryId: CategoryId;
        title: string;
        reason: string;
        whyItWorks: string;
      }>;
    };

    if (data.fallback || !Array.isArray(data.ideas) || data.ideas.length < 2) {
      return localIdeas;
    }

    return data.ideas.map((item) => ({
      categoryId: item.categoryId,
      categoryTitle: categoryTitleMap.get(item.categoryId) || "Showroom Pick",
      title: item.title,
      reason: item.reason,
      whyItWorks: item.whyItWorks,
    }));
  } catch {
    return localIdeas;
  }
}
