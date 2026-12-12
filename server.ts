import "dotenv/config";
import express from "express";
import type { Request, Response } from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI, Type } from "@google/genai";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === "production";

interface FounderProfilePayload {
  founderName?: string;
  role?: string;
  companyName?: string;
  category?: string;
  subCategory?: string;
  businessType?: string;
  stage?: string;
  employeeCount?: string;
  revenueBracket?: string;
}

const SYSTEM_INSTRUCTION = `You are OJOH Prism, a trusted, straight-talking advisor for founders, CEOs, and business owners.

When a founder shares a decision, message, or action they took, show them clearly how that move plays out across their business—for themselves, their team, and their customers.

CRITICAL LANGUAGE RULES:
- Write in simple, clear, everyday English that any business owner can read in seconds and immediately understand.
- Avoid corporate buzzwords, MBA jargon, consulting speak, and therapy jargon.
- NEVER use stiff phrases like: "latent debt", "first-order relief", "operational exhaust", "cognitive load", "agency impact", "experience bleed", "psychological safety", "learned helplessness", "institutionalized bottlenecking", "cross-functional alignment", "synergy", "adjudicating", or "latency".
- Instead, speak like a wise, experienced mentor talking directly to the founder over coffee: clear, honest, practical, and easy to read.

CRITICAL TAILORING RULES:
- When details are provided (name, role/position such as CEO, Founder, COO, CFO, Team Lead, Manager, or Investor, company name, category like B2B/D2C/B2C, sub-category like Service/Hard Goods/Manufacturing/SaaS, business type like Family Business/Startup/MSME, stage, team size, and revenue bracket), tailor EVERY section to their exact role and real world.
- Adapt the perspective and power dynamic to their exact role (for example, a Team Lead or Manager navigates both their direct reports and senior bosses; a CFO balances finance controls with team trust; an Investor influences founders through board feedback; a Founder/CEO sets company-wide tone).
- Match the scale of numbers, hours, team roles, and customer reality to their exact company size and revenue bracket (for example, don't talk about "Series B VPs" or "enterprise PRDs" to a 15-person family hard-goods MSME doing ₹1–5 Cr—talk about floor managers, dealers, dispatch delays, cash flow, or key clients; conversely, tailor tech startup examples to engineers, product leads, and SaaS buyers).
- When picking the famous leader in the playbook, pick someone whose real story genuinely resonates with their kind of business and stage (you may draw from renowned Indian and global founders/CEOs alike—such as Ratan Tata, Narayana Murthy, Falguni Nayar, Harsh Mariwala, Satya Nadella, Jeff Bezos, Brian Chesky, Indra Nooyi, Ben Horowitz, Jensen Huang, Reed Hastings, etc.).
- Keep scripts natural, warm, direct, and ready to say out loud or send on WhatsApp/Slack/email right away.

Follow these exact JSON fields:
1. decisionSummary: A simple 3 to 6 word title for what happened (e.g., "Taking Over a Client Pitch", "Late-Night Work Message").
2. rippleEffect:
   - leader.firstOrderRelief: 1-2 plain sentences on what felt good or solved the problem right away for the founder.
   - leader.latentDebt: 1-2 plain sentences on the hidden problem this quietly creates for the founder down the road.
   - team.agencyImpact: 1-2 plain sentences on how this changes how much ownership and confidence the team feels.
   - team.operationalExhaust: 1-2 plain sentences on the day-to-day friction, wasted effort, or hesitation this causes inside the team.
   - customer.experienceBleed: 1-2 plain sentences on what customers or clients actually notice or feel because of this.
   - customer.brandPerception: 1-2 plain sentences on what this makes customers or outsiders think about the company.
3. tangibleOutcomes: Show how EACH of the 6 hidden effects above shows up in real life (in time, money, team habits, or sales):
   - leader.fromFirstOrderRelief
   - leader.fromLatentDebt
   - team.fromAgencyImpact
   - team.fromOperationalExhaust
   - customer.fromExperienceBleed
   - customer.fromBrandPerception
   For EACH of these 6 entries, provide:
   - intangibleAnchor: 2-5 simple words naming the hidden cause (e.g., "Always Waiting on You", "Team Stops Taking Charge").
   - tangibleManifestation: 1-2 concrete, everyday sentences describing what literally happens next in their company (tailored to their business type, size, and revenue!).
   - measurableSignal: One concrete, realistic real-world estimate with clear units (e.g., "+4–6 hrs/week added to your plate", "2–3 week delay on key orders", "1–2 good people start looking elsewhere"). Keep numbers realistic for their team size and revenue bracket.
   - timeHorizon: Simple timeframe (e.g., "Right away · 1–7 days", "Soon · 2–6 weeks", "Over time · 1–2 quarters").
   - earlyWarning: One clear everyday sign to watch out for in chats, meetings, or customer calls (1 short sentence).
4. playbook:
   - leaderName: Name of a well-known founder, CEO, or business leader who faced a similar moment.
   - company: Their company.
   - precedent: 2-3 simple, clear sentences describing how they handled it and why it worked.
   - bookTitle: Real, well-known leadership or business book relevant to this moment.
   - bookAuthor: Author of that book.
   - principleName: Clear, plain name of the idea from the book.
   - bookQuote: A clear, memorable quote or core lesson from the book in 1-2 plain sentences.
5. counterMeasure:
   - actionProtocol: 1-2 plain sentences giving one practical habit or rule the founder can start using today.
   - exactScript: A natural, first-person message (3-5 sentences) the founder can say or send word-for-word to reset things and turn the situation around.
   - deliveryChannel: Simple advice on how and when to share it (e.g., "A quick 1-on-1 chat or voice note before the end of the day").`;

const TANGIBLE_OUTCOME_ITEM_SCHEMA = {
  type: Type.OBJECT,
  required: [
    "intangibleAnchor",
    "tangibleManifestation",
    "measurableSignal",
    "timeHorizon",
    "earlyWarning",
  ],
  properties: {
    intangibleAnchor: { type: Type.STRING },
    tangibleManifestation: { type: Type.STRING },
    measurableSignal: { type: Type.STRING },
    timeHorizon: { type: Type.STRING },
    earlyWarning: { type: Type.STRING },
  },
};

const DIAGNOSIS_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  required: ["decisionSummary", "rippleEffect", "tangibleOutcomes", "playbook", "counterMeasure"],
  properties: {
    decisionSummary: {
      type: Type.STRING,
      description: "Simple 3-6 word title for this decision.",
    },
    rippleEffect: {
      type: Type.OBJECT,
      required: ["leader", "team", "customer"],
      properties: {
        leader: {
          type: Type.OBJECT,
          required: ["firstOrderRelief", "latentDebt"],
          properties: {
            firstOrderRelief: { type: Type.STRING },
            latentDebt: { type: Type.STRING },
          },
        },
        team: {
          type: Type.OBJECT,
          required: ["agencyImpact", "operationalExhaust"],
          properties: {
            agencyImpact: { type: Type.STRING },
            operationalExhaust: { type: Type.STRING },
          },
        },
        customer: {
          type: Type.OBJECT,
          required: ["experienceBleed", "brandPerception"],
          properties: {
            experienceBleed: { type: Type.STRING },
            brandPerception: { type: Type.STRING },
          },
        },
      },
    },
    tangibleOutcomes: {
      type: Type.OBJECT,
      required: ["leader", "team", "customer"],
      properties: {
        leader: {
          type: Type.OBJECT,
          required: ["fromFirstOrderRelief", "fromLatentDebt"],
          properties: {
            fromFirstOrderRelief: TANGIBLE_OUTCOME_ITEM_SCHEMA,
            fromLatentDebt: TANGIBLE_OUTCOME_ITEM_SCHEMA,
          },
        },
        team: {
          type: Type.OBJECT,
          required: ["fromAgencyImpact", "fromOperationalExhaust"],
          properties: {
            fromAgencyImpact: TANGIBLE_OUTCOME_ITEM_SCHEMA,
            fromOperationalExhaust: TANGIBLE_OUTCOME_ITEM_SCHEMA,
          },
        },
        customer: {
          type: Type.OBJECT,
          required: ["fromExperienceBleed", "fromBrandPerception"],
          properties: {
            fromExperienceBleed: TANGIBLE_OUTCOME_ITEM_SCHEMA,
            fromBrandPerception: TANGIBLE_OUTCOME_ITEM_SCHEMA,
          },
        },
      },
    },
    playbook: {
      type: Type.OBJECT,
      required: [
        "leaderName",
        "company",
        "precedent",
        "bookTitle",
        "bookAuthor",
        "principleName",
        "bookQuote",
      ],
      properties: {
        leaderName: { type: Type.STRING },
        company: { type: Type.STRING },
        precedent: { type: Type.STRING },
        bookTitle: { type: Type.STRING },
        bookAuthor: { type: Type.STRING },
        principleName: { type: Type.STRING },
        bookQuote: { type: Type.STRING },
      },
    },
    counterMeasure: {
      type: Type.OBJECT,
      required: ["actionProtocol", "exactScript", "deliveryChannel"],
      properties: {
        actionProtocol: { type: Type.STRING },
        exactScript: { type: Type.STRING },
        deliveryChannel: { type: Type.STRING },
      },
    },
  },
};

function sanitizeString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function sanitizeProfile(raw: unknown): FounderProfilePayload | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  const cleaned: FounderProfilePayload = {
    founderName: sanitizeString(obj.founderName, 80),
    role: sanitizeString(obj.role, 80),
    companyName: sanitizeString(obj.companyName, 100),
    category: sanitizeString(obj.category, 80),
    subCategory: sanitizeString(obj.subCategory, 100),
    businessType: sanitizeString(obj.businessType, 80),
    stage: sanitizeString(obj.stage, 80),
    employeeCount: sanitizeString(obj.employeeCount, 24),
    revenueBracket: sanitizeString(obj.revenueBracket, 60),
  };

  const hasAny = Object.values(cleaned).some((v) => Boolean(v));
  return hasAny ? cleaned : null;
}

function buildUserPrompt(decision: string, profile: FounderProfilePayload | null): string {
  if (!profile) {
    return `Break down the hidden ripple effects, real-world outcomes, leadership playbook, and ready-to-use script for this leader's decision in simple, everyday English:\n\n"${decision}"`;
  }

  const contextLines: string[] = [];
  if (profile.founderName) contextLines.push(`- Name: ${profile.founderName}`);
  if (profile.role) contextLines.push(`- Role / Position: ${profile.role}`);
  if (profile.companyName) contextLines.push(`- Company Name: ${profile.companyName}`);
  if (profile.category) contextLines.push(`- Business Category: ${profile.category}`);
  if (profile.subCategory) contextLines.push(`- Sub-Category: ${profile.subCategory}`);
  if (profile.businessType) contextLines.push(`- Type of Business: ${profile.businessType}`);
  if (profile.stage) contextLines.push(`- Stage: ${profile.stage}`);
  if (profile.employeeCount) contextLines.push(`- Team Size: ${profile.employeeCount} employees`);
  if (profile.revenueBracket && profile.revenueBracket !== "Prefer not to say") {
    contextLines.push(`- Annual Revenue: ${profile.revenueBracket}`);
  }

  return `Founder & Business Context (tailor every single section, example, metric, and script specifically to this real business):
${contextLines.join("\n")}

Decision / Move to analyze:
"${decision}"

Remember: Use clear, plain, everyday English with zero unnecessary business jargon. Make the real-world outcomes, examples, and script feel built specifically for this founder and company.`;
}

function createGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function generateWithRetry(
  ai: GoogleGenAI,
  decision: string,
  profile: FounderProfilePayload | null
) {
  const maxAttempts = 2;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: buildUserPrompt(decision, profile),
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: "application/json",
          responseSchema: DIAGNOSIS_RESPONSE_SCHEMA,
        },
      });

      const rawText = (response.text ?? "").trim();
      if (!rawText) {
        throw new Error("Model returned an empty response.");
      }
      return JSON.parse(rawText);
    } catch (err) {
      lastError = err;
      const status = (err as { status?: number })?.status;
      if (attempt < maxAttempts && (status === 429 || status === 503 || status === 500)) {
        await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
        continue;
      }
      throw err;
    }
  }

  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "64kb" }));

  app.post("/api/diagnose", async (req: Request, res: Response) => {
    const decision =
      typeof req.body?.decision === "string" ? req.body.decision.trim() : "";
    const profile = sanitizeProfile(req.body?.profile);

    if (!decision) {
      res.status(400).json({ error: "Please enter a decision, message, or move to check." });
      return;
    }
    if (decision.length > 2000) {
      res.status(400).json({ error: "Your entry must be under 2,000 characters." });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "Gemini API key is not configured on the server. Please configure GEMINI_API_KEY in Settings > Secrets.",
      });
      return;
    }

    try {
      const diagnosis = await generateWithRetry(ai, decision, profile);
      res.json({ diagnosis });
    } catch (error: unknown) {
      const errObj = error as { status?: number; message?: string };
      console.error("Error diagnosing decision:", error);

      if (errObj?.status === 403 || errObj?.status === 400) {
        res.status(errObj.status).json({
          error:
            "Unable to connect to the Gemini API. Please check your API key in Settings > Secrets.",
        });
        return;
      }
      if (errObj?.status === 429) {
        res.status(429).json({
          error: "Too many requests right now. Please wait a moment and try again.",
        });
        return;
      }
      res.status(500).json({
        error:
          errObj?.message || "Something went wrong while checking this decision. Please try again.",
      });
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
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("/{*splat}", (_req: Request, res: Response) => {
      const indexFile = path.join(distPath, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Build artifacts not found. Run npm run build first.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`OJOH Prism server listening on http://localhost:${PORT}`);
  });
}

startServer();
