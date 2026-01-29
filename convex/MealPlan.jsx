import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const CreateMealPlan = mutation({
  args: {
    recipeId: v.id("recipes"),
    date: v.string(),
    mealType: v.string(),
    uid: v.id("Users"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("mealPlan", {
      recipeId: args.recipeId,
      date: args.date,
      mealType: args.mealType,
      uid: args.uid,
    });
  },
});

export const GetTodaysMealPlan = query({
  args: {
    uid: v.id("Users"),
    date: v.string(),
  },
  handler: async (ctx, args) => {
    // Fetch meal plans for this user for the given date
    const mealPlans = await ctx.db
      .query("mealPlan")
      .filter((q) =>
        q.and(q.eq(q.field("uid"), args.uid), q.eq(q.field("date"), args.date))
      )
      .collect();

    // Map meal plans to their recipes and skip any missing recipes
    const results = await Promise.all(
      mealPlans.map(async (mealPlan) => {
        const recipe = await ctx.db.get(mealPlan.recipeId);
        if (!recipe) return null; // Skip if recipe is deleted
        return { mealPlan, recipe };
      })
    );

    // Return only valid results
    return results.filter(Boolean);
  },
});

export const updateStatus = mutation({
  args: {
    id: v.id("mealPlan"),
    status: v.boolean(),
    calories: v.number(),
  },
  handler: async (ctx, args) => {
    const result = await ctx.db.patch(args.id, {
      status: args.status,
      calories: args.calories,
    });
  },
});

export const GetTotalcaloriesConsumed = query({
  args: {
    date: v.string(),
    uid: v.id("Users"),
  },
  handler: async (ctx, args) => {
    const mealPlanResult = await ctx.db
      .query("mealPlan")
      .filter((q) =>
        q.and(
          q.eq(q.field("uid"), args.uid),
          q.eq(q.field("date"), args.date),
          q.eq(q.field("status"), true)
        )
      )
      .collect();

    const totalCalories = mealPlanResult?.reduce((sum, meal) => {
      return sum + (meal.calories ?? 0);
    }, 0);

    return totalCalories;
  },
});
