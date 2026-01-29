import Colors from "@/Shared/Colors";
import { useMutation } from "convex/react";
import { useRouter } from "expo-router";
import { useContext, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Prompt from "../Shared/Prompt";
import { GenerateAIRecipe, GenerateRecipeImage } from "../services/AiModel";
import { UserContext } from "./../context/UserContext";
import { api } from "./../convex/_generated/api";
import LoadingDialog from "./LoadingDialog";

export default function RecipeOptionList({ recipeOption }) {
  const [loading, setLoading] = useState(false);
  const CreateRecipe = useMutation(api.Recipes.CreateRecipe);
  const { user } = useContext(UserContext);
  const router = useRouter();

  const onRecipeOptionSelect = async (recipe) => {
    if (loading) return;
    setLoading(true);

    const PROMPT =
      `RecipeName: ${recipe?.recipeName} Description: ${recipe.description} ` +
      Prompt.GENERATE_COMPLETE_RECIPE_PROMPT;

    try {
      // 1️⃣ Generate AI Recipe
      const parsedJSONResp = await GenerateAIRecipe(PROMPT);

      // 2️⃣ Sanitize JSON
      const safeJSONResp = {
        ...parsedJSONResp,
        ingredients: (parsedJSONResp.ingredients || []).map((item) => ({
          icon: item?.icon || "",
          name: item?.name || "",
          quantity: item?.quantity?.toString() || "",
        })),
        steps: (parsedJSONResp.steps || []).map((step) => step || ""),
        calories: parsedJSONResp.calories || 0,
        cookTime: parsedJSONResp.cookTime || 0,
        category: parsedJSONResp.category || "",
        serveTo: parsedJSONResp.serveTo || 1,
        description: parsedJSONResp.description || "",
        recipeName: parsedJSONResp.recipeName || "Unnamed Recipe",
        imagePrompt: parsedJSONResp.imagePrompt || "",
      };

      // 3️⃣ Generate Recipe Image (no fallback)
      const imagePrompt =
        safeJSONResp?.imagePrompt?.trim() ||
        "A realistic high-quality photo of a delicious dish served on a plate";

      const imageUrl = await GenerateRecipeImage(imagePrompt);
      console.log("🟢 Image generated successfully!");

      // 4️⃣ Save to Convex
      if (!user?._id) throw new Error("User ID missing");

      const saveRecipeResult = await CreateRecipe({
        jsonData: safeJSONResp,
        imageUrl,
        recipeName: safeJSONResp.recipeName,
        uid: user._id,
      });

      console.log("✅ Recipe saved:", saveRecipeResult);
      setLoading(false);

      // 5️⃣ Navigate to RecipeDetail
      router.push({
        pathname: "/recipe-detail",
        params: { recipeId: saveRecipeResult._id || saveRecipeResult.id },
      });
    } catch (err) {
      console.error("❌ Recipe creation failed:", err);
      setLoading(false);
    }
  };

  return (
    <View style={{ marginTop: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>Select Recipe</Text>
      <View>
        {recipeOption.map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => onRecipeOptionSelect(item)}
            disabled={loading}
            style={{
              padding: 15,
              borderWidth: 0.2,
              borderRadius: 15,
              marginVertical: 8,
              opacity: loading ? 0.5 : 1,
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>
              {item?.recipeName}
            </Text>
            <Text style={{ color: Colors.GRAY }}>{item?.description}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <LoadingDialog loading={loading} />
    </View>
  );
}
