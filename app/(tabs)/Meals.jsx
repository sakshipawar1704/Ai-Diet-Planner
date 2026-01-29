/*import { useQuery } from "convex/react";
import { FlatList, Platform, Text, View } from "react-native";
import RecipeCard from "../../components/RecipeCard";
import GenerateRecipeCard from "./../../components/GenerateRecipe";
import { api } from "./../../convex/_generated/api";
export default function Meals() {
  const recipeList = useQuery(api.Recipes.GetAllRecipes);
  // console.log(recipeList);

  return (
    <FlatList
      data={[]}
      renderItem={() => null}
      ListHeaderComponent={
        <View
          style={{
            padding: 20,
            paddingTop: Platform.OS === "ios" ? 40 : 30,
          }}
        >
          <Text
            style={{
              fontSize: 25,
              fontWeight: "bold",
            }}
          >
            Discover Recipes 🥗
          </Text>

          <GenerateRecipeCard />

          <View>
            <FlatList
              data={recipeList}
              numColumns={2}
              renderItem={({ item }) => <RecipeCard recipe={item} />}
            />
          </View>
        </View>
      }
    />
  );
}
*/

import { useQuery } from "convex/react";
import { FlatList, Platform, Text, View } from "react-native";
import RecipeCard from "../../components/RecipeCard";
import GenerateRecipeCard from "./../../components/GenerateRecipe";
import { api } from "./../../convex/_generated/api";

export default function Meals() {
  const recipeList = useQuery(api.Recipes.GetAllRecipes) || [];

  const header = (
    <View
      style={{
        padding: 20,
        paddingTop: Platform.OS === "ios" ? 40 : 30,
      }}
    >
      <Text style={{ fontSize: 25, fontWeight: "bold" }}>
        Discover Recipes 🥗
      </Text>

      <GenerateRecipeCard />
    </View>
  );

  return (
    <FlatList
      data={recipeList}
      keyExtractor={(item) => item._id}
      numColumns={2}
      renderItem={({ item }) => <RecipeCard recipe={item} />}
      ListHeaderComponent={header}
      contentContainerStyle={{ paddingBottom: 20 }}
    />
  );
}
