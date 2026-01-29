import {
  Fire02Icon,
  PlusSignSquareIcon,
  ServingFoodIcon,
  TimeQuarter02Icon,
} from "@hugeicons/core-free-icons";

import { HugeiconsIcon } from "@hugeicons/react-native";
import { Image, Platform, StyleSheet, Text, View } from "react-native";
import Colors from "./../Shared/Colors";

export default function RecipeIntro({ recipeDetail }) {
  const RecipeJson = recipeDetail?.jsonData;

  if (!recipeDetail) return null; // early return if no data

  return (
    <View style={styles.container}>
      {recipeDetail?.imageUrl ? (
        <Image
          source={{
            uri: recipeDetail?.imageUrl
              ? recipeDetail.imageUrl.startsWith("data:image")
                ? recipeDetail.imageUrl // Base64 image
                : recipeDetail.imageUrl // Regular URL
              : undefined, // No image
          }}
          style={styles.image}
        />
      ) : null}

      <View style={styles.headerRow}>
        <Text style={styles.recipeName}>{recipeDetail.recipeName}</Text>
        <HugeiconsIcon
          icon={PlusSignSquareIcon}
          size={40}
          color={Colors.PRIMARY}
        />
      </View>

      <Text style={styles.description}>{RecipeJson?.description}</Text>

      <View style={styles.statsRow}>
        <View style={styles.propertyContainer}>
          <HugeiconsIcon icon={Fire02Icon} color={Colors.PRIMARY} size={27} />
          <Text style={styles.subText}>Calories</Text>
          <Text style={styles.counts}>{RecipeJson?.calories}</Text>
        </View>

        <View style={styles.propertyContainer}>
          <HugeiconsIcon
            icon={TimeQuarter02Icon}
            color={Colors.PRIMARY}
            size={27}
          />
          <Text style={styles.subText}>Time</Text>
          <Text style={styles.counts}>{RecipeJson?.cookTime} min</Text>
        </View>

        <View style={styles.propertyContainer}>
          <HugeiconsIcon
            icon={ServingFoodIcon}
            color={Colors.PRIMARY}
            size={27}
          />
          <Text style={styles.subText}>Serve</Text>
          <Text style={styles.counts}>{RecipeJson?.serveTo}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: Platform.OS === "ios" ? 40 : 20,
    flexShrink: 1,
  },
  image: {
    width: "100%",
    height: 260,
    borderRadius: 25,
    resizeMode: "cover",
    marginBottom: 15,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 7,
    marginBottom: 8,
  },
  recipeName: {
    fontSize: 25,
    fontWeight: "bold",
    flexShrink: 1,
  },
  description: {
    fontSize: 16,
    marginTop: 4,
    color: Colors.GRAY,
    lineHeight: 25,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },
  propertyContainer: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#fbf5ff",
    padding: 6,
    borderRadius: 10,
    marginHorizontal: 4,
  },
  subText: {
    fontSize: 16,
    marginTop: 2,
  },
  counts: {
    fontSize: 22,
    color: Colors.PRIMARY,
    fontWeight: "bold",
  },
});
