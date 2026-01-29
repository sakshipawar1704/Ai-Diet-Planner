import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const CreateRecipe = mutation({
  args: {
    jsonData: v.any(),
    uid: v.id("Users"),
    recipeName: v.string(),
    imageUrl: v.string(),
  },
  handler: async (ctx, args) => {
    // 1️⃣ Validate UID
    if (!args.uid) {
      throw new Error("❌ User ID (uid) is required to create a recipe.");
    }

    // 2️⃣ Validate and sanitize recipeName
    const recipeName = args.recipeName?.trim() || "Unnamed Recipe";

    // 3️⃣ Validate and sanitize imageUrl
    // 3️⃣ Validate and sanitize imageUrl
    let imageUrl = args.imageUrl?.trim() || "";

    // 🔥 FIX BROKEN data:image+URL merge
    if (imageUrl.startsWith("data:image") && imageUrl.includes("https")) {
      imageUrl = imageUrl.split("data:image/png;base64,")[1];
    }

    if (
      imageUrl &&
      !/^https?:\/\//.test(imageUrl) &&
      !imageUrl.startsWith("data:image")
    ) {
      throw new Error(
        "❌ Invalid image URL. Must start with http://, https://, or be a base64 data URL"
      );
    }

    // 4️⃣ Parse jsonData if it is a string
    let jsonData = args.jsonData;
    if (!jsonData) {
      throw new Error("❌ jsonData cannot be empty");
    }
    if (typeof jsonData === "string") {
      try {
        jsonData = JSON.parse(jsonData);
      } catch (e) {
        console.error("Invalid JSON string in jsonData:", jsonData);
        throw new Error(
          "❌ jsonData contains invalid JSON. Do NOT send JSON.stringify."
        );
      }
    }

    // 5️⃣ Deep sanitize JSON to remove undefined or invalid values
    const sanitize = (data) => {
      if (data === null || data === undefined) return null;
      if (Array.isArray(data)) return data.map(sanitize);
      if (typeof data === "object") {
        return Object.fromEntries(
          Object.entries(data)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, sanitize(v)])
        );
      }
      return data;
    };
    const cleanJson = sanitize(jsonData);

    if (
      !cleanJson ||
      (typeof cleanJson === "object" && Object.keys(cleanJson).length === 0)
    ) {
      throw new Error("❌ jsonData cannot be empty after sanitization");
    }

    // 6️⃣ Insert safely into DB
    const result = await ctx.db.insert("recipes", {
      jsonData: cleanJson,
      uid: args.uid,
      recipeName,
      imageUrl,
    });

    return {
      success: true,
      recipeName,
      imageUrl,
      id: result,
    };
  },
});

export const getRecipeById = query({
  args: {
    id: v.id("recipes"),
  },
  handler: async (ctx, args) => {
    const recipe = await ctx.db.get(args.id);
    if (!recipe) {
      throw new Error("Recipe not found");
    }
    return recipe;
  },
});

export const GetAllRecipes = query({
  handler: async (ctx, args) => {
    const result = await ctx.db.query("recipes").collect();
    return result;
  },
});
