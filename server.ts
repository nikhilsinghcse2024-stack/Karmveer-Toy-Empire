import "dotenv/config";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === "production";

interface GiftFinderPayload {
  recipient?: string;
  age?: string;
  budget?: string;
  occasion?: string;
  interests?: string[];
  allowedCategories?: Array<{ id: string; title: string }>;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "64kb" }));

  app.post("/api/gift-finder", async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      return res.json({ fallback: true });
    }

    const body = (req.body || {}) as GiftFinderPayload;
    const allowedCategories = Array.isArray(body.allowedCategories)
      ? body.allowedCategories.slice(0, 12)
      : [];

    if (allowedCategories.length === 0) {
      return res.json({ fallback: true });
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const categoryListText = allowedCategories
        .map((c) => `${c.id}: ${c.title}`)
        .join(", ");

      const prompt = [
        "You are helping a parent or adult gift-buyer pick category-level gift ideas at a large toy showroom in Adgaon, Nashik.",
        `Recipient: ${String(body.recipient || "Not sure")}`,
        `Age group: ${String(body.age || "3-5")}`,
        `Budget band: ${String(body.budget || "1000-2500")}`,
        `Occasion: ${String(body.occasion || "Birthday")}`,
        `Interests: ${Array.isArray(body.interests) && body.interests.length > 0 ? body.interests.join(", ") : "General play"}`,
        `Allowed showroom categories (must choose categoryId strictly from this list): ${categoryListText}`,
        "Rules: Suggest 3 to 4 category-level gift ideas only. Do NOT invent specific brand prices, do NOT claim toys are certified/BIS approved/safe, and do NOT promise discounts. Keep each reason warm, practical, and concise for parents.",
      ].join("\n");

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4500);

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          abortSignal: controller.signal,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                categoryId: { type: Type.STRING },
                title: { type: Type.STRING },
                reason: { type: Type.STRING },
                whyItWorks: { type: Type.STRING },
              },
              required: ["categoryId", "title", "reason", "whyItWorks"],
            },
          },
        },
      });

      clearTimeout(timeoutId);

      const text = (response.text || "").trim();
      const parsed = JSON.parse(text);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        return res.json({ fallback: true });
      }

      const validIds = new Set(allowedCategories.map((c) => c.id));
      const sanitized = parsed
        .filter((item) => item && typeof item.categoryId === "string" && validIds.has(item.categoryId))
        .slice(0, 4)
        .map((item) => ({
          categoryId: String(item.categoryId),
          title: String(item.title || "").slice(0, 80),
          reason: String(item.reason || "").slice(0, 180),
          whyItWorks: String(item.whyItWorks || "").slice(0, 140),
        }));

      if (sanitized.length < 2) {
        return res.json({ fallback: true });
      }

      return res.json({ ideas: sanitized });
    } catch {
      return res.json({ fallback: true });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      const indexPath = path.join(distDir, "index.html");
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send("Build not found");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
