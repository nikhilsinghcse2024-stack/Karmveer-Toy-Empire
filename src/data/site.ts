import type {
  CategoryItem,
  CollectibleItem,
  FaqItem,
  GallerySlot,
  GiftPackageItem,
  InstagramSlot,
  Language,
  ProductItem,
  ReviewItem,
} from "../types";

// TODO: Confirm exact spelling with the owner — business Instagram and ads spell it "Karmveer",
// while Google Maps and showroom signage use "Karmaveer".
export const BRAND_NAME = "Karmaveer Toy Empire";

export const SITE_CONFIG = {
  brandName: BRAND_NAME,
  // TODO: Confirm exact tagline preference with owner
  tagline: "Thousands of toys under one roof in Adgaon, Nashik",
  // TODO: Replace with live production domain URL once deployed
  siteUrl: "https://karmaveertoyempire.example",
  phoneDisplay: "+91 77968 57878",
  phoneHref: "tel:+917796857878",
  whatsappDigits: "917796857878",
  address: {
    line1: "Near HP Petrol Pump, Sagar Village, Jatra Hotel",
    line2: "Adgaon, Nashik, Maharashtra 422003",
    full: "Near HP Petrol Pump, Sagar Village, Jatra Hotel, Adgaon, Nashik, Maharashtra 422003",
    landmark: "Near HP Petrol Pump, Adgaon",
    // TODO: Confirm exact parking capacity & instructions with store owner
    parkingNote: "Convenient roadside & showroom front parking area (Placeholder — confirm details with store)",
  },
  hours: {
    label: "Monday to Sunday, 10:00 AM - 9:00 PM",
    shortLabel: "Open Daily · 10:00 AM – 9:00 PM",
    openHour24: 10,
    closeHour24: 21,
    scheduleRows: [
      { day: "Monday – Friday", hours: "10:00 AM – 9:00 PM" },
      { day: "Saturday", hours: "10:00 AM – 9:00 PM" },
      { day: "Sunday", hours: "10:00 AM – 9:00 PM" },
    ],
  },
  rating: {
    score: "4.9",
    reviewCount: 188,
    label: "4.9 Google Rating",
    countLabel: "188 Reviews",
    // TODO: Replace with direct Google Business Profile Reviews URL
    googleReviewsUrl:
      "https://www.google.com/maps/search/?api=1&query=Karmaveer+Toy+Empire+Adgaon+Nashik+422003",
  },
  maps: {
    // TODO: Replace with exact Google Maps CID / Place link for direct turn-by-turn navigation
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Karmaveer+Toy+Empire+Near+HP+Petrol+Pump+Adgaon+Nashik+422003",
    embedQueryUrl:
      "https://maps.google.com/maps?q=Near%20HP%20Petrol%20Pump%20Adgaon%20Nashik%20422003&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  social: {
    // TODO: Confirm exact Instagram handle & URL with owner
    instagramHandle: "@karmveertoyempire",
    instagramUrl: "https://instagram.com/karmveertoyempire",
  },
  startingPriceNote: "Starting from ₹499 (confirm with store)",
  // TODO: Paste your deployed Google Apps Script Web App URL here to log enquiries into Google Sheets
  enquiryWebhookUrl: "",
  // Owner feature flags (keep OFF unless confirmed by the store owner)
  flags: {
    // Set to true ONLY if the owner provides verified safety/BIS documentation to display
    showSafetyCertifications: false,
    // Set to true ONLY if the owner activates an in-store game score reward or offer
    gameRewardEnabled: false,
    gameRewardText: "",
  },
  parentsNotice:
    "Our website is intended for parents and adults. Toy details, prices and availability should be confirmed with the store.",
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: "ride-on",
    title: "Ride-on Cars & Bikes",
    titleMr: "राइड-ऑन कार आणि बाईक",
    subtitle: "Electric jeeps, sleek sports ride-ons & toddler push cars",
    ageHint: "1.5 – 7 yrs",
    tintBg: "#FFF3D6",
    accentColor: "#FFC83D",
    illustration: "rideon",
    bentoSpan: "wide",
    confirmedInStore: true,
  },
  {
    id: "rc-drones",
    title: "RC Cars & Drones",
    titleMr: "आरसी कार आणि ड्रोन",
    subtitle: "Remote-control racers, stunt crawlers & beginner mini drones",
    ageHint: "4 – 14+ yrs",
    tintBg: "#E6F6FC",
    accentColor: "#5CC3E8",
    illustration: "drone",
    bentoSpan: "standard",
    confirmedInStore: true,
  },
  {
    id: "bikes-hoverboards",
    title: "Dirt Bikes & Hoverboards",
    titleMr: "डर्ट बाईक आणि हॉवरबोर्ड",
    subtitle: "Play dirt bikes, balance rides & self-balancing hoverboards",
    ageHint: "6 – 14+ yrs",
    tintBg: "#FFEBE8",
    accentColor: "#FF6B57",
    illustration: "hoverboard",
    bentoSpan: "standard",
    confirmedInStore: true,
  },
  {
    id: "jcb-construction",
    title: "JCB & Construction",
    titleMr: "जेसीबी आणि कन्स्ट्रक्शन खेळणी",
    subtitle: "Excavators, dump trucks, cranes & sandbox builders",
    ageHint: "2 – 9 yrs",
    tintBg: "#FFF3D6",
    accentColor: "#FFC83D",
    illustration: "jcb",
    bentoSpan: "standard",
    confirmedInStore: true,
  },
  {
    id: "diecast-collectibles",
    title: "Diecast & Collectibles",
    titleMr: "डायकास्ट आणि कलेक्शन कार",
    subtitle: "Hot Wheels, Matchbox & scale metal display cars",
    ageHint: "3 – Adult",
    tintBg: "#E8ECF6",
    accentColor: "#151A3D",
    illustration: "diecast",
    bentoSpan: "standard",
    confirmedInStore: true,
  },
  {
    id: "educational-puzzles",
    title: "Educational Games & Puzzles",
    titleMr: "शैक्षणिक खेळ आणि कोडी",
    subtitle: "STEM kits, wooden puzzles, board games & brain teasers",
    ageHint: "2 – 12+ yrs",
    tintBg: "#E5F7F0",
    accentColor: "#7DD3B0",
    illustration: "blocks",
    bentoSpan: "wide",
    confirmedInStore: true,
  },
  {
    id: "newborn-essentials",
    title: "Newborn Essentials",
    titleMr: "नवजात बाळांसाठी खेळणी",
    subtitle: "Soft rattles, crib mobiles, tummy-time mats & gentle plush",
    ageHint: "0 – 2 yrs",
    tintBg: "#FFEBE8",
    accentColor: "#FF6B57",
    illustration: "teddy",
    bentoSpan: "standard",
    confirmedInStore: true,
  },
  {
    id: "gift-hampers",
    title: "Gift Hampers",
    titleMr: "गिफ्ट हॅम्पर्स आणि रिटर्न गिफ्ट्स",
    subtitle: "Curated birthday boxes, festival packs & party return gifts",
    ageHint: "All ages",
    tintBg: "#E5F7F0",
    accentColor: "#7DD3B0",
    illustration: "hamper",
    bentoSpan: "standard",
    confirmedInStore: true,
  },
];

// TODO: Replace every placeholder product name, price, and photo with real store inventory.
export const PLACEHOLDER_PRODUCTS: ProductItem[] = [
  {
    id: "prod-rideon-coupe",
    name: "Electric Sports Ride-On Coupe (Sample Item)",
    categoryId: "ride-on",
    categoryLabel: "Ride-on Cars & Bikes",
    ageGroup: "3-5",
    priceBand: "6000-plus",
    priceDisplay: "Price on WhatsApp (Placeholder)",
    shortNote: "Showroom floor model example — multiple colours & seat styles available in store.",
    availabilityNote: "In stock? Confirm on WhatsApp",
    illustration: "rideon",
    imageSrc: "/src/assets/images/rideon_cars_studio_1796902756057.jpg",
    isPlaceholder: true,
  },
  {
    id: "prod-rc-crawler",
    name: "4x4 Off-Road RC Rock Crawler (Sample Item)",
    categoryId: "rc-drones",
    categoryLabel: "RC Cars & Drones",
    ageGroup: "6-9",
    priceBand: "1000-2500",
    priceDisplay: "From ₹499 range (Placeholder)",
    shortNote: "High-grip tyres and rechargeable battery style RC car example.",
    availabilityNote: "In stock? Confirm on WhatsApp",
    illustration: "car",
    isPlaceholder: true,
  },
  {
    id: "prod-mini-drone",
    name: "Indoor Propeller Mini Drone (Sample Item)",
    categoryId: "rc-drones",
    categoryLabel: "RC Cars & Drones",
    ageGroup: "10+",
    priceBand: "2500-6000",
    priceDisplay: "Price on WhatsApp (Placeholder)",
    shortNote: "Lightweight guarded-propeller flyer for supervised outdoor/indoor play.",
    availabilityNote: "In stock? Confirm on WhatsApp",
    illustration: "drone",
    isPlaceholder: true,
  },
  {
    id: "prod-hoverboard",
    name: "LED Wheel Balance Hoverboard (Sample Item)",
    categoryId: "bikes-hoverboards",
    categoryLabel: "Dirt Bikes & Hoverboards",
    ageGroup: "10+",
    priceBand: "6000-plus",
    priceDisplay: "Price on WhatsApp (Placeholder)",
    shortNote: "Ask in-store for rider weight options and trial guidance.",
    availabilityNote: "In stock? Confirm on WhatsApp",
    illustration: "hoverboard",
    isPlaceholder: true,
  },
  {
    id: "prod-dirt-bike",
    name: "Battery & Play Dirt Bike Series (Sample Item)",
    categoryId: "bikes-hoverboards",
    categoryLabel: "Dirt Bikes & Hoverboards",
    ageGroup: "6-9",
    priceBand: "2500-6000",
    priceDisplay: "Price on WhatsApp (Placeholder)",
    shortNote: "Motocross-inspired toy bikes & ride-on two-wheelers.",
    availabilityNote: "In stock? Confirm on WhatsApp",
    illustration: "hoverboard",
    isPlaceholder: true,
  },
  {
    id: "prod-jcb-excavator",
    name: "Articulated JCB Excavator & Loader (Sample Item)",
    categoryId: "jcb-construction",
    categoryLabel: "JCB & Construction",
    ageGroup: "3-5",
    priceBand: "under-1000",
    priceDisplay: "Starting ₹499+ (Placeholder)",
    shortNote: "Movable scoop arm and sturdy wheels for sandpit or living-room play.",
    availabilityNote: "In stock? Confirm on WhatsApp",
    illustration: "jcb",
    isPlaceholder: true,
  },
  {
    id: "prod-hotwheels-pack",
    name: "Hot Wheels & Matchbox Diecast Pack (Sample Item)",
    categoryId: "diecast-collectibles",
    categoryLabel: "Diecast & Collectibles",
    ageGroup: "6-9",
    priceBand: "under-1000",
    priceDisplay: "Ask store for MRP (Placeholder)",
    shortNote: "Single blisters, multi-packs, and collector castings refreshed regularly.",
    availabilityNote: "In stock? Confirm on WhatsApp",
    illustration: "diecast",
    imageSrc: "/src/assets/images/collectors_diecast_display_1796902756959.jpg",
    isPlaceholder: true,
  },
  {
    id: "prod-edu-stem",
    name: "Magnetic Tiles & Logic Puzzle Set (Sample Item)",
    categoryId: "educational-puzzles",
    categoryLabel: "Educational Games & Puzzles",
    ageGroup: "3-5",
    priceBand: "1000-2500",
    priceDisplay: "Starting ₹499+ (Placeholder)",
    shortNote: "Hands-on colour, shape, and spatial reasoning building play.",
    availabilityNote: "In stock? Confirm on WhatsApp",
    illustration: "blocks",
    isPlaceholder: true,
  },
  {
    id: "prod-edu-board",
    name: "Family Strategy & Science Activity Kit (Sample Item)",
    categoryId: "educational-puzzles",
    categoryLabel: "Educational Games & Puzzles",
    ageGroup: "10+",
    priceBand: "1000-2500",
    priceDisplay: "Price on WhatsApp (Placeholder)",
    shortNote: "Screen-free evening board games and age-graded learning boxes.",
    availabilityNote: "In stock? Confirm on WhatsApp",
    illustration: "rocket",
    isPlaceholder: true,
  },
  {
    id: "prod-newborn-gym",
    name: "Soft Plush Teddy & Crib Rattle Set (Sample Item)",
    categoryId: "newborn-essentials",
    categoryLabel: "Newborn Essentials",
    ageGroup: "0-2",
    priceBand: "under-1000",
    priceDisplay: "Starting ₹499+ (Placeholder)",
    shortNote: "Gentle fabrics and sensory play essentials for infants and toddlers.",
    availabilityNote: "In stock? Confirm on WhatsApp",
    illustration: "teddy",
    isPlaceholder: true,
  },
  {
    id: "prod-toddler-walker",
    name: "First Steps Activity Walker & Blocks (Sample Item)",
    categoryId: "newborn-essentials",
    categoryLabel: "Newborn Essentials",
    ageGroup: "0-2",
    priceBand: "1000-2500",
    priceDisplay: "Price on WhatsApp (Placeholder)",
    shortNote: "Early-years stacking rings, push walkers, and sensory toys.",
    availabilityNote: "In stock? Confirm on WhatsApp",
    illustration: "blocks",
    isPlaceholder: true,
  },
  {
    id: "prod-gift-hamper",
    name: "Curated Birthday Gift Box (Sample Item)",
    categoryId: "gift-hampers",
    categoryLabel: "Gift Hampers",
    ageGroup: "3-5",
    priceBand: "1000-2500",
    priceDisplay: "Custom budget (Placeholder)",
    shortNote: "Customised by our staff based on child age, interest, and gift budget.",
    availabilityNote: "In stock? Confirm on WhatsApp",
    illustration: "hamper",
    imageSrc: "/src/assets/images/birthday_gift_hamper_1796902758817.jpg",
    isPlaceholder: true,
  },
];

// TODO: Replace placeholder collector cards with actual current peg/case arrivals.
export const COLLECTORS_ITEMS: CollectibleItem[] = [
  {
    id: "col-hw-mainline",
    name: "Hot Wheels Mainlines & Multi-Packs",
    seriesLabel: "Placeholder Showcase · Ask for current pegs",
    scaleLabel: "1:64 Diecast",
    note: "Sports cars, muscle icons, fantasy castings, and track-ready packs.",
    accentHex: "#FFC83D",
    imageSrc: "/src/assets/images/collectors_diecast_display_1796902756959.jpg",
    isPlaceholder: true,
  },
  {
    id: "col-matchbox",
    name: "Matchbox Classic & Utility Vehicles",
    seriesLabel: "Placeholder Showcase · Ask for current stock",
    scaleLabel: "1:64 Diecast",
    note: "Realistic sedans, rescue rigs, construction units, and city classics.",
    accentHex: "#FF6B57",
    isPlaceholder: true,
  },
  {
    id: "col-premium-scale",
    name: "Display Scale Metal Models",
    seriesLabel: "Placeholder Showcase · Confirm scale & models",
    scaleLabel: "1:32 / 1:24",
    note: "Opening-door collector coupes, SUVs, and desk display bikes.",
    accentHex: "#5CC3E8",
    isPlaceholder: true,
  },
  {
    id: "col-track-sets",
    name: "Loops, Launchers & Collector Cases",
    seriesLabel: "Placeholder Showcase · Confirm availability",
    scaleLabel: "Playsets",
    note: "Stunt loops and carrying cases for growing home garages.",
    accentHex: "#7DD3B0",
    isPlaceholder: true,
  },
];

// TODO: Replace placeholder birthday/bulk package budgets and counts with store pricing.
export const GIFT_PACKAGES: GiftPackageItem[] = [
  {
    id: "pkg-return-gifts",
    title: "Birthday Return Gift Packs",
    occasion: "Kids Parties",
    suggestedCount: "10 – 50+ packs (Placeholder)",
    priceNote: "Custom per-child budget · Confirm with store",
    highlights: [
      "Age-matched puzzles, diecast cars, art sets or mini games",
      "Neatly packed & ready before your party date",
      "Staff helps mix options within your per-gift budget",
    ],
    imageSrc: "/src/assets/images/birthday_gift_hamper_1796902758817.jpg",
    isPlaceholder: true,
  },
  {
    id: "pkg-grand-hamper",
    title: "Milestone Birthday & Baby Hampers",
    occasion: "First Birthdays & Naming Ceremonies",
    suggestedCount: "Single bespoke hamper (Placeholder)",
    priceNote: "Custom hamper · Confirm with store",
    highlights: [
      "Combine newborn essentials, plush companions or ride-ons",
      "Gift-wrapped by our showroom team",
      "Video-call or WhatsApp photo preview before pickup",
    ],
    isPlaceholder: true,
  },
  {
    id: "pkg-school-corporate",
    title: "School Events & Corporate Family Days",
    occasion: "Institutions & Bulk Orders",
    suggestedCount: "25 – 200+ units (Placeholder)",
    priceNote: "Bulk quote on request · Confirm with store",
    highlights: [
      "Educational kits, board games, and activity hampers",
      "Mixed age brackets sorted clearly by class or group",
      "Direct store coordination via WhatsApp or call",
    ],
    isPlaceholder: true,
  },
];

// TODO: Replace placeholder showroom photos with real photography of your Adgaon showroom.
export const SHOWROOM_GALLERY: GallerySlot[] = [
  {
    id: "gal-main-floor",
    title: "Wide, Organised Showroom Aisles",
    caption: "Sample showroom visual — replace with real Adgaon floor photo",
    aspect: "16:9",
    illustration: "showroom",
    imageSrc: "/src/assets/images/showroom_bright_interior_1796902757675.jpg",
    isPlaceholder: true,
  },
  {
    id: "gal-rideon-bay",
    title: "Electric Ride-On Cars & Bikes Bay",
    caption: "Sample product visual — replace with showroom ride-on section photo",
    aspect: "4:3",
    illustration: "rideon",
    imageSrc: "/src/assets/images/rideon_cars_studio_1796902756057.jpg",
    isPlaceholder: true,
  },
  {
    id: "gal-diecast-wall",
    title: "Hot Wheels & Diecast Wall",
    caption: "Sample collector visual — replace with real diecast wall photo",
    aspect: "4:3",
    illustration: "diecast",
    imageSrc: "/src/assets/images/collectors_diecast_display_1796902756959.jpg",
    isPlaceholder: true,
  },
  {
    id: "gal-newborn-corner",
    title: "Newborn & Educational Zone",
    caption: "Photo placeholder — upload real educational & newborn aisle photo",
    aspect: "4:3",
    illustration: "blocks",
    isPlaceholder: true,
  },
];

// REAL REVIEWS PROVIDED BY THE BUSINESS — text preserved verbatim, emojis removed.
// TODO: Confirm real reviewer names with owner if permission is available; currently displayed as "Google Reviewer".
export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    category: "Range and Showroom",
    quote:
      "Karmaveer Toy Empire has an incredible variety of toys ranging from newborn essentials to amazing educational games for older kids. The showroom is massive, clean, and beautifully organized.",
    reviewerName: "Google Reviewer",
    rating: 5,
    sourceLabel: "Google Review",
  },
  {
    id: "rev-2",
    category: "Staff",
    quote: "The staff is polite patient, and helps you choose the perfect gift.",
    reviewerName: "Google Reviewer",
    rating: 5,
    sourceLabel: "Google Review",
  },
  {
    id: "rev-3",
    category: "Collectibles",
    quote: "Nice collection of cars and collectable like hotwheels, matchbox etc",
    reviewerName: "Google Reviewer",
    rating: 5,
    sourceLabel: "Google Review",
  },
  {
    id: "rev-4",
    category: "Cars and Bikes",
    quote:
      "One of the best and biggest toy shop in city. Rc Car, ride on car, bike, dirt bike, diecast. Best collection",
    reviewerName: "Google Reviewer",
    rating: 5,
    sourceLabel: "Google Review",
  },
  {
    id: "rev-5",
    category: "Quality and Service",
    quote:
      "A great toy showroom with a wonderful collection of toys for kids of all ages. Excellent quality, reasonable prices, and friendly customer service. Highly recommended for anyone looking for the perfect toys for their little ones!",
    reviewerName: "Google Reviewer",
    rating: 5,
    sourceLabel: "Google Review",
  },
];

// TODO: Replace with real Instagram reel thumbnails and permalinks.
export const INSTAGRAM_SLOTS: InstagramSlot[] = [
  {
    id: "ig-1",
    title: "New Ride-On Jeep Arrival",
    formatLabel: "Reel Placeholder",
    caption: "Walkaround of the latest showroom electric ride-on models.",
    illustration: "rideon",
    tintBg: "#FFF3D6",
    isPlaceholder: true,
  },
  {
    id: "ig-2",
    title: "Fresh Hot Wheels Pegs",
    formatLabel: "Post Placeholder",
    caption: "Weekend collector showcase at our Adgaon diecast rack.",
    illustration: "diecast",
    tintBg: "#E6F6FC",
    isPlaceholder: true,
  },
  {
    id: "ig-3",
    title: "RC Stunt Demo",
    formatLabel: "Reel Placeholder",
    caption: "Testing off-road crawlers and beginner mini drones.",
    illustration: "drone",
    tintBg: "#FFEBE8",
    isPlaceholder: true,
  },
  {
    id: "ig-4",
    title: "Birthday Gift Packing",
    formatLabel: "Reel Placeholder",
    caption: "How our team builds age-matched return gift hampers.",
    illustration: "hamper",
    tintBg: "#E5F7F0",
    isPlaceholder: true,
  },
];

// TODO: Review and replace placeholder policy answers (delivery, returns, warranty, payment methods) with exact store policies.
export const FAQS: FaqItem[] = [
  {
    id: "faq-hours",
    question: "What are your showroom timings?",
    answer:
      "We are open all seven days of the week, Monday to Sunday from 10:00 AM to 9:00 PM at our Adgaon, Nashik showroom.",
  },
  {
    id: "faq-prices",
    question: "What is the starting price range at the showroom?",
    answer:
      "Promotional pricing mentions items starting from ₹499 (confirm current options and exact prices directly with the store on WhatsApp or during your visit).",
    isPlaceholderPolicy: true,
  },
  {
    id: "faq-specific-toy",
    question: "Do you have a specific toy, RC model, or Hot Wheels car in stock?",
    answer:
      "Because stock moves quickly across thousands of items, message us on WhatsApp at +91 77968 57878 with the toy name or photo and our staff will check the shelf for you before you visit.",
  },
  {
    id: "faq-delivery",
    question: "Do you offer local delivery in Nashik?",
    answer:
      "Placeholder policy: Please ask the showroom on WhatsApp regarding local delivery availability in Adgaon and Nashik, or pickup options for large ride-on cars.",
    isPlaceholderPolicy: true,
  },
  {
    id: "faq-returns",
    question: "What is your exchange or return policy?",
    answer:
      "Placeholder policy: Please confirm exchange conditions, time window, and original-packaging requirements at the billing counter or on WhatsApp before purchase.",
    isPlaceholderPolicy: true,
  },
  {
    id: "faq-warranty",
    question: "Is there warranty or service support on electric ride-on cars and RC toys?",
    answer:
      "Placeholder policy: Battery, charger, and brand warranty terms vary by model. Please confirm exact support terms with our showroom staff at purchase.",
    isPlaceholderPolicy: true,
  },
  {
    id: "faq-payments",
    question: "Which payment options are accepted at the store?",
    answer:
      "Placeholder policy: Please confirm accepted in-store payment methods (UPI, cards, cash) directly with the showroom team. Our website does not process online payments.",
    isPlaceholderPolicy: true,
  },
  {
    id: "faq-bulk",
    question: "Can I book birthday return gifts or school bulk orders?",
    answer:
      "Yes! Share the number of children, age group, and budget per gift using our Birthday & Bulk Enquiry form or WhatsApp, and our staff will suggest curated options.",
  },
  {
    id: "faq-whatsapp",
    question: "How does WhatsApp enquiry work?",
    answer:
      "Pick toys into your Wishlist, use the Gift Finder, or fill the Enquiry form — clicking the WhatsApp button opens a pre-filled chat directly with +91 77968 57878 so you get quick answers from the store.",
  },
];

export const COPY: Record<
  Language,
  {
    openNow: string;
    closedNow: string;
    until9pm: string;
    opensAt10am: string;
    navToys: string;
    navGiftFinder: string;
    navPlay: string;
    navVisit: string;
    whatsappEnquiry: string;
    heroHeadlineLead: string;
    heroHeadlineAccent: string;
    heroHeadlineTail: string;
    heroSub: string;
    exploreToys: string;
    whatsappUs: string;
    scrollCue: string;
    sec01Eyebrow: string;
    sec01Title: string;
    sec02Eyebrow: string;
    sec02Title: string;
    sec03Eyebrow: string;
    sec03Title: string;
    sec04Eyebrow: string;
    sec04Title: string;
    sec05Eyebrow: string;
    sec05Title: string;
    sec06Eyebrow: string;
    sec06Title: string;
    sec07Eyebrow: string;
    sec07Title: string;
    sec08Eyebrow: string;
    sec08Title: string;
    sec09Eyebrow: string;
    sec09Title: string;
    sec10Eyebrow: string;
    sec10Title: string;
    sec11Eyebrow: string;
    sec11Title: string;
    wishlistLabel: string;
    callLabel: string;
    whatsappShort: string;
  }
> = {
  EN: {
    openNow: "Open now",
    closedNow: "Closed now",
    until9pm: "until 9:00 PM",
    opensAt10am: "Opens 10:00 AM",
    navToys: "Toys",
    navGiftFinder: "Gift Finder",
    navPlay: "Play",
    navVisit: "Visit Store",
    whatsappEnquiry: "WhatsApp Enquiry",
    heroHeadlineLead: "A whole world of",
    heroHeadlineAccent: "toys,",
    heroHeadlineTail: "under one roof.",
    heroSub:
      "A large, thoughtfully organised toy showroom in Adgaon, Nashik — from electric ride-on cars, RC crawlers and Hot Wheels to newborn essentials and birthday gift hampers.",
    exploreToys: "Explore Toys",
    whatsappUs: "WhatsApp Us",
    scrollCue: "Scroll to explore the showroom",
    sec01Eyebrow: "01 · Shop by Category",
    sec01Title: "Eight aisles of play, sorted for every age",
    sec02Eyebrow: "02 · Toy Catalog",
    sec02Title: "Preview sample favourites & enquire on WhatsApp",
    sec03Eyebrow: "03 · Smart Gift Finder",
    sec03Title: "Not sure what to gift? Let us narrow it down",
    sec04Eyebrow: "04 · Play Zone",
    sec04Title: "Play with us",
    sec05Eyebrow: "05 · Collectors' Corner",
    sec05Title: "Diecast, Hot Wheels & Matchbox",
    sec06Eyebrow: "06 · Birthdays & Bulk",
    sec06Title: "Birthday hampers, return gifts & school orders",
    sec07Eyebrow: "07 · Visit the Showroom",
    sec07Title: "Step inside our Adgaon, Nashik space",
    sec08Eyebrow: "08 · Why Families Choose Us",
    sec08Title: "Built around unhurried, helpful toy shopping",
    sec09Eyebrow: "09 · Customer Voices",
    sec09Title: "What Nashik families say on Google",
    sec10Eyebrow: "10 · From Our Feed",
    sec10Title: "Latest showroom moments",
    sec11Eyebrow: "11 · Quick Answers",
    sec11Title: "Questions parents ask most",
    wishlistLabel: "Wishlist",
    callLabel: "Call",
    whatsappShort: "WhatsApp",
  },
  MR: {
    openNow: "सध्या सुरू आहे",
    closedNow: "सध्या बंद आहे",
    until9pm: "रात्री ९:०० वाजेपर्यंत",
    opensAt10am: "सकाळी १०:०० वाजता सुरू",
    navToys: "खेळणी",
    navGiftFinder: "गिफ्ट फाइंडर",
    navPlay: "खेळा",
    navVisit: "शोरूम भेट",
    whatsappEnquiry: "व्हॉट्सॲप चौकशी",
    heroHeadlineLead: "एकाच छताखाली",
    heroHeadlineAccent: "खेळण्यांचे",
    heroHeadlineTail: "भव्य दालन.",
    heroSub:
      "आडगाव, नाशिक येथील सुटसुटीत आणि भव्य खेळण्यांचे शोरूम — इलेक्ट्रिक राइड-ऑन कार, आरसी कार, हॉट व्हील्स, शैक्षणिक खेळ आणि वाढदिवसाच्या भेटवस्तू.",
    exploreToys: "खेळणी पहा",
    whatsappUs: "व्हॉट्सॲप करा",
    scrollCue: "शोरूम पाहण्यासाठी खाली स्क्रोल करा",
    sec01Eyebrow: "०१ · विभागानुसार पहा",
    sec01Title: "प्रत्येक वयोगटासाठी खेळण्यांचे आठ विभाग",
    sec02Eyebrow: "०२ · खेळणी कॅटलॉग",
    sec02Title: "नमुना खेळणी पहा आणि व्हॉट्सॲपवर विचारा",
    sec03Eyebrow: "०३ · स्मार्ट गिफ्ट फाइंडर",
    sec03Title: "भेट काय द्यावी? योग्य पर्याय सहज निवडा",
    sec04Eyebrow: "०४ · प्ले झोन",
    sec04Title: "आमच्यासोबत खेळा",
    sec05Eyebrow: "०५ · कलेक्टर्स कॉर्नर",
    sec05Title: "डायकास्ट, हॉट व्हील्स आणि मॅचबॉक्स",
    sec06Eyebrow: "०६ · वाढदिवस आणि मोठ्या ऑर्डर्स",
    sec06Title: "वाढदिवस हॅम्पर्स, रिटर्न गिफ्ट्स आणि शाळा ऑर्डर्स",
    sec07Eyebrow: "०७ · शोरूमला भेट द्या",
    sec07Title: "आडगाव, नाशिक येथील आमचे शोरूम",
    sec08Eyebrow: "०८ · कुटुंबे आम्हाला का निवडतात",
    sec08Title: "शांत, स्वच्छ आणि मनमिळावू सेवेचा अनुभव",
    sec09Eyebrow: "०९ · ग्राहकांचे अनुभव",
    sec09Title: "नाशिकमधील पालकांचे गुगल रिव्ह्यू",
    sec10Eyebrow: "१० · इन्स्टाग्राम अपडेट्स",
    sec10Title: "शोरूममधील काही खास क्षण",
    sec11Eyebrow: "११ · नेहमीचे प्रश्न",
    sec11Title: "पालकांचे महत्त्वाचे प्रश्न व उत्तरे",
    wishlistLabel: "विशलिस्ट",
    callLabel: "कॉल",
    whatsappShort: "व्हॉट्सॲप",
  },
};
