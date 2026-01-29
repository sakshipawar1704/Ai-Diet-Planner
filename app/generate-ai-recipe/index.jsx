import { useMutation } from "convex/react";
import { useRouter } from "expo-router";
import { useContext, useState } from "react";
import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Prompt from "../../Shared/Prompt";
import RecipeOptionList from "../../components/RecipeOptionList";
import { UserContext } from "../../context/UserContext";
import { api } from "../../convex/_generated/api";
import { GenerateAIRecipe, GenerateRecipeImage } from "../../services/AiModel";
import Colors from "./../../Shared/Colors";
import Button from "./../../components/shared/Button";

export default function GenerateAiRecipe() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [recipeOption, setRecipeOption] = useState([]);

  const router = useRouter();
  const { user } = useContext(UserContext);
  const createRecipeMutation = useMutation(api.recipes.createRecipe);

  const GenerateRecipeOptions = async () => {
    if (!input.trim()) {
      Alert.alert("Error", "Please enter some ingredients");
      return;
    }

    setLoading(true);

    try {
      const PROMPT = `Ingredients: ${input.trim()} ${Prompt.GENERATE_RECIPE_OPTION_PROMPT}`;

      const result = await GenerateAIRecipe(PROMPT);

      if (!result?.variants) {
        Alert.alert("AI Error", "Invalid recipe response");
        setLoading(false);
        return;
      }

      console.log("🔥 Parsed variants:", result.variants);

      setRecipeOption(result.variants);
    } catch (e) {
      console.log("❌ Parsing Error:", e);
      Alert.alert("Error", "Failed to generate recipes.");
    }

    setLoading(false);
  };

  const handleSelectRecipe = async (recipe) => {
    if (!user?._id) {
      Alert.alert("Error", "Please login to save recipe");
      return;
    }

    try {
      // 1️⃣ Ensure image exists – generate if missing
      let finalImageUrl = recipe.imageUrl;

      if (!finalImageUrl) {
        const img = await GenerateRecipeImage(recipe.recipeName || "food");
        finalImageUrl = img?.imageUrl;
      }

      // 2️⃣ Save to Convex
      const saved = await createRecipeMutation({
        jsonData: recipe,
        uid: user._id,
        recipeName: recipe.recipeName,
        imageUrl: finalImageUrl,
      });

      // 3️⃣ Navigate
      router.push({
        pathname: "/recipe-detail",
        params: { recipeId: saved._id },
      });
    } catch (error) {
      console.log("❌ Save Error:", error);
      Alert.alert("Error", "Could not save recipe.");
    }
  };

  return (
    <View style={styles.main}>
      <Text style={styles.title}>AI Recipe Generator ✨</Text>
      <Text style={styles.subtitle}>
        Generate personalized recipes using AI
      </Text>

      <TextInput
        style={styles.textArea}
        placeholder="Enter your ingredients"
        onChangeText={setInput}
      />

      <View style={{ marginTop: 25 }}>
        <Button
          title={"Generate Recipe"}
          onPress={GenerateRecipeOptions}
          loading={loading}
        />
      </View>

      {recipeOption?.length > 0 && (
        <RecipeOptionList
          recipeOption={recipeOption}
          onSelectRecipe={handleSelectRecipe}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    paddingTop: Platform.OS === "ios" ? 40 : 30,
    padding: 20,
    backgroundColor: Colors.WHITE,
    height: "100%",
  },
  title: { fontSize: 30, fontWeight: "bold" },
  subtitle: { marginTop: 5, color: Colors.GRAY, fontSize: 16 },
  textArea: {
    padding: 15,
    borderWidth: 1,
    borderRadius: 10,
    marginTop: 15,
    fontSize: 16,
    height: 150,
    textAlignVertical: "top",
    backgroundColor: Colors.WHITE,
  },
});
