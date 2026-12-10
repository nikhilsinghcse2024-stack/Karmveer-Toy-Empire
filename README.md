# Karmaveer Toy Empire — Showroom Website

A premium, parent-friendly showroom website for **Karmaveer Toy Empire** (Adgaon, Nashik) built with React, TypeScript, Vite, Tailwind CSS, Motion, Lenis, and HTML5 Canvas mini-games.

---

## 1. Editing Store Content (`src/data/site.ts`)

All editable business facts, catalog items, prices, offers, timings, FAQs, reviews, and links live in **`/src/data/site.ts`**:

- **Brand Name**: Update `BRAND_NAME` at the top of `src/data/site.ts` (currently `"Karmaveer Toy Empire"` — confirm spelling `"Karmaveer"` vs `"Karmveer"` with the owner).
- **Products & Prices**: Edit `PLACEHOLDER_PRODUCTS` to replace sample product names, descriptions, age groups, price labels, and `imageSrc` paths.
- **Showroom Gallery & Instagram**: Update `SHOWROOM_GALLERY` and `INSTAGRAM_SLOTS` with real showroom photography and links.
- **Policies & FAQs**: Replace the placeholder answers in `FAQS` (local delivery, returns/exchange, warranty, payment methods) with your confirmed store policies.
- **Owner Feature Flags (`SITE_CONFIG.flags`)**:
  - `showSafetyCertifications`: Keep `false` unless you have verified certification/BIS info to display.
  - `gameRewardEnabled` / `gameRewardText`: Keep `false` unless you decide to launch an in-store reward for game players.

---

## 2. Adding Your Store Logo (`/public/logo.png`)

1. Create a `/public` folder at the project root (if it does not exist yet).
2. Drop your square transparent logo file at **`/public/logo.png`**.
3. The navbar, mobile drawer, and footer automatically display `/logo.png` inside the 44px glass pill and fall back to the inline toy-block SVG mark if the file is missing.

---

## 3. Setting the Google Sheet Enquiry Webhook

To log website enquiries directly into a Google Sheet alongside opening WhatsApp:

1. Open a Google Sheet → **Extensions → Apps Script**.
2. Paste a `doPost(e)` handler that parses `JSON.parse(e.postData.contents)` and appends `[name, phone, enquiryType, toyOrCategory, budget, message, submittedAt]` to your sheet.
3. Deploy as a **Web App** (Execute as: *Me*, Who has access: *Anyone*).
4. Copy the Web App URL and paste it into `SITE_CONFIG.enquiryWebhookUrl` in `src/data/site.ts`.

---

## 4. Optional Gemini Gift Finder Enhancement

By default, the Gift Finder runs 100% locally via `src/lib/giftFinder.ts` (`generateLocalGiftIdeas`) so it works offline and never fails.

To enable optional server-side Gemini enhancement (`server.ts` `/api/gift-finder`):
1. Set `GEMINI_API_KEY` in your server environment / Secrets panel.
2. Set `VITE_ENABLE_GEMINI_GIFT_FINDER="true"` in `.env`.
3. If the API key is missing, rate-limited, or slow (> 4s), the frontend silently falls back to the local generator with zero error messages shown to visitors.

---

## 5. Local Development & Deployment

### Run Locally
```bash
npm install
npm run dev
```

### Build & Production Server (Full-Stack Node)
```bash
npm run build
NODE_ENV=production npm start
```

### Static Hosting (Netlify / Vercel)
If hosting purely as a static SPA without the optional `/api/gift-finder` Express endpoint:
- Keep `VITE_ENABLE_GEMINI_GIFT_FINDER="false"`.
- Build command: `npm run build`
- Publish / Output directory: `dist`
- Node version: `20+`
