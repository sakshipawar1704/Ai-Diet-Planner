import axios from "axios";
import OpenAI from "openai";

const AIMODELNAME = "meta-llama/llama-3.1-8b-instruct";
const OPENROUTER_KEY = process.env.EXPO_PUBLIC_OPENROUTER_API_KEY;
const AIGURU_KEY = process.env.EXPO_PUBLIC_AIGURU_API_KEY;

if (!OPENROUTER_KEY) console.warn("⚠️ Missing EXPO_PUBLIC_OPENROUTER_API_KEY");
if (!AIGURU_KEY) console.warn("⚠️ Missing EXPO_PUBLIC_AIGURU_API_KEY");

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: OPENROUTER_KEY,
});

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

/**
 * Calculate daily calories + proteins
 */
export const CalculateCaloriesAI = async (PROMPT) => {
  try {
    const result = await openai.chat.completions.create({
      model: AIMODELNAME,
      messages: [
        {
          role: "system",
          content: "You are a fitness and nutrition AI. Respond ONLY in JSON.",
        },
        { role: "user", content: PROMPT },
      ],
    });

    const msg = result?.choices?.[0]?.message?.content?.trim();
    if (!msg) throw new Error("Empty AI response");

    const cleaned = msg
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(cleaned);
  } catch (err) {
    console.error("🔥 CalculateCaloriesAI Error:", err.message);
    throw err;
  }
};

/**
 * Generate AI Recipe JSON
 */
export const GenerateAIRecipe = async (PROMPT) => {
  const MAX_RETRIES = 3;
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const result = await openai.chat.completions.create({
        model: AIMODELNAME,
        messages: [
          {
            role: "system",
            content:
              "You are a helpful AI chef. Respond strictly in JSON only.",
          },
          { role: "user", content: PROMPT },
        ],
      });

      let msg = result?.choices?.[0]?.message?.content?.trim();
      if (!msg) throw new Error("Empty model response");

      // Clean JSON
      msg = msg
        .replace(/```(json)?/gi, "")
        .replace(/^[^{[]+/, "")
        .replace(/[^}\]]+$/, "")
        .trim();

      try {
        return JSON.parse(msg);
      } catch {
        // Auto-fix minor issues
        const fixed = msg
          .replace(/([}\]"'])\s*([{"'])/g, "$1,$2")
          .replace(/,\s*([}\]])/g, "$1");
        return JSON.parse(fixed);
      }
    } catch (err) {
      console.error(`Recipe attempt ${attempt} failed:`, err?.message || err);
      if (attempt < MAX_RETRIES) await delay(4000 * attempt);
      else throw err;
    }
  }
};

/**
 * Generate AI Recipe Image
 
export const GenerateRecipeImage = async (prompt) => {
  if (!prompt?.trim()) throw new Error("Prompt cannot be empty");
  const MAX_RETRIES = 3;
  const BASE_URL = "https://aigurulab.tech";

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const response = await axios.post(
        `${BASE_URL}/api/generate-image`,
        {
          input: prompt,
          model: "sdxl",
          width: 1024,
          height: 1024,
        },
        {
          headers: {
            "x-api-key": AIGURU_KEY,
            "Content-Type": "application/json",
          },
          timeout: 60000,
        }
      );

      const base64 = response?.data?.image;
      if (!base64) throw new Error("No image returned from API");
      const imageUrl = response?.data?.image; // full URL

      return imageUrl;
    } catch (err) {
      console.error(
        `Image attempt ${attempt} failed:`,
        err?.response?.data || err.message
      );
      if (attempt < MAX_RETRIES) await delay(5000 * attempt);
      else throw new Error("GenerateRecipeImage failed after 3 attempts");
    }
  }
};*/

export const GenerateRecipeImage = async (prompt) => {
  if (!prompt?.trim()) throw new Error("Prompt cannot be empty");
  const MAX_RETRIES = 3;
  const BASE_URL = "https://aigurulab.tech";

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const response = await axios.post(
        `${BASE_URL}/api/generate-image`,
        {
          input: prompt,
          model: "sdxl",
          width: 1024,
          height: 1024,
        },
        {
          headers: {
            "x-api-key": AIGURU_KEY,
            "Content-Type": "application/json",
          },
          timeout: 60000,
        }
      );

      const base64 = response?.data?.image;
      if (!base64) throw new Error("No image returned from API");

      // ✅ Add prefix for React Native
      return `data:image/png;base64,${base64}`;
    } catch (err) {
      console.error(
        `Image attempt ${attempt} failed:`,
        err?.response?.data || err.message
      );
      if (attempt < MAX_RETRIES) await delay(5000 * attempt);
      else throw new Error("GenerateRecipeImage failed after 3 attempts");
    }
  }
};
