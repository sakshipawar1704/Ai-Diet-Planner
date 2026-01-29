import { FlatList, Text, View } from "react-native";
import Colors from "../Shared/Colors";

export default function RecipeIngredients({ recipeDetail }) {
  // ✅ FIX: Always give an empty array if missing
  const ingredients = recipeDetail?.jsonData?.ingredients || [];
  console.log(ingredients);

  return (
    <View style={{ marginTop: 10 }}>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>Ingredients</Text>

        <Text style={{ fontSize: 20 }}>{ingredients.length} Items</Text>
      </View>

      <FlatList
        data={ingredients}
        renderItem={({ item }) => (
          <View
            style={{
              marginTop: 10,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 5,
              }}
            >
              <Text
                style={{
                  padding: 4,
                  fontSize: 23,
                  backgroundColor: Colors.SECONDARY,
                  borderRadius: 99,
                }}
              >
                {item?.icon}
              </Text>

              <Text style={{ fontSize: 17, fontWeight: "600" }}>
                {item?.name}
              </Text>
            </View>

            <Text style={{ color: Colors.GRAY, fontSize: 16 }}>
              {item?.quantity}
            </Text>
          </View>
        )}
      />
    </View>
  );
}
