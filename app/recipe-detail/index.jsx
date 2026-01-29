import { useQuery } from "convex/react";
import { useLocalSearchParams } from "expo-router/build/hooks";
import { useRef } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import ActionSheet from "react-native-actions-sheet";

import AddToMealActionSheet from "../../components/AddToMealActionSheet";
import RecipeIngredients from "../../components/RecipeIngredients";
import RecipeIntro from "../../components/RecipeIntro";
import RecipeSteps from "../../components/RecipeSteps";
import { api } from "../../convex/_generated/api";
import Colors from "./../../Shared/Colors";
import Button from "./../../components/shared/Button";

export default function RecipeDetail() {
  const { recipeId } = useLocalSearchParams();
  const actionSheetRef = useRef();

  const recipeDetail = useQuery(
    api.Recipes.getRecipeById,
    recipeId ? { id: recipeId } : null
  );

  console.log("🔥 FULL RECIPE DETAIL --->", recipeDetail);

  // Missing ID
  if (!recipeId) {
    return (
      <Centered>
        <Text>❌ Recipe ID is missing.</Text>
      </Centered>
    );
  }

  // Loading
  if (!recipeDetail) {
    return (
      <Centered>
        <ActivityIndicator size="large" color={Colors.PRIMARY} />
        <Text style={{ marginTop: 10 }}>Loading recipe...</Text>
      </Centered>
    );
  }

  // Not Found
  if (!recipeDetail || Object.keys(recipeDetail).length === 0) {
    return (
      <Centered>
        <Text>❌ Recipe not found.</Text>
      </Centered>
    );
  }

  return (
    <FlatList
      data={[]} // 🔥 No rows — we only use header/footer
      keyExtractor={() => "empty"}
      contentContainerStyle={{
        backgroundColor: Colors.WHITE,
        minHeight: "100%",
      }}
      ListHeaderComponent={
        <View style={{ flexGrow: 1 }}>
          <RecipeIntro recipeDetail={recipeDetail} />
          <RecipeIngredients recipeDetail={recipeDetail} />
          <RecipeSteps recipeDetail={recipeDetail} />
          <View style={{ marginVertical: 10, paddingHorizontal: 20 }}>
            <Button
              title="Add to Meal Plan"
              onPress={() => actionSheetRef.current?.show()}
            />
          </View>
        </View>
      }
      ListFooterComponent={
        <ActionSheet ref={actionSheetRef}>
          <AddToMealActionSheet
            recipeDetail={recipeDetail}
            hideActionSheet={() => actionSheetRef.current.hide()}
          />
        </ActionSheet>
      }
    />
  );
}

function Centered({ children }) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      {children}
    </View>
  );
}
