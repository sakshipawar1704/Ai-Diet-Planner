import { CheckmarkSquare03Icon, SquareIcon } from "@hugeicons/core-free-icons";

import { HugeiconsIcon } from "@hugeicons/react-native";
import { useMutation } from "convex/react";
import { useContext } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { api } from "../convex/_generated/api";
import Colors from "../Shared/Colors";
import { RefreshDataContext } from "./../context/RefreshDataContext";

export default function MealPlanCard({ mealPlanInfo }) {
  const { recipe } = mealPlanInfo;

  const updateStatus = useMutation(api.MealPlan.updateStatus);
  const { refreshData, setRefreshData } = useContext(RefreshDataContext);

  const onCheck = async (status) => {
    const result = await updateStatus({
      id: mealPlanInfo?.mealPlan?._id,
      status: status,
      calories: mealPlanInfo?.recipe?.jsonData?.calories,
    });
    Alert.alert("Greate!", "Status Updated..!");
    setRefreshData(Date.now());
  };
  // If no recipe or no image, don't render the card at all
  if (!recipe || !recipe.imageUrl) return null;

  const getFirebaseImageUrl = (url) => {
    if (!url) return null;
    return url.includes("?alt=media") ? url : url + "?alt=media";
  };

  return (
    <View
      style={{
        padding: 10,
        display: "flex",
        flexDirection: "row",
        gap: 12,
        backgroundColor: Colors.WHITE,
        borderRadius: 10,
        marginTop: 10,
      }}
    >
      <Image
        source={{ uri: getFirebaseImageUrl(recipe.imageUrl) }}
        style={styles.image}
      />
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 10,
          flex: 1,
        }}
      >
        <View>
          <Text style={styles.mealTypeText}>
            {mealPlanInfo?.mealPlan?.mealType}
          </Text>
          <Text style={styles.recipeName}>
            {mealPlanInfo?.recipe?.recipeName}
          </Text>
          <Text style={styles.calories}>
            {mealPlanInfo?.recipe?.jsonData?.calories} kcal
          </Text>
        </View>
        <View>
          {mealPlanInfo?.mealPlan.status !== true ? (
            <TouchableOpacity onPress={() => onCheck(true)} color={Colors.GRAY}>
              <HugeiconsIcon icon={SquareIcon} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={() => onCheck(false)}>
              <HugeiconsIcon
                icon={CheckmarkSquare03Icon}
                color={Colors.GREEN}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    padding: 10,
    flexDirection: "row",
    gap: 4,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 15,
  },
  mealTypeText: {
    backgroundColor: Colors.SECONDARY,
    color: Colors.PRIMARY, // fixed
    padding: 1,
    paddingHorizontal: 10,
    borderRadius: 99,
    flexWrap: "wrap",
  },
  recipeName: {
    fontSize: 18,
    fontWeight: "bold",
  },
  calories: {
    fontSize: 15,
    fontWeight: "500",
    marginTop: 5,
    color: Colors.GREEN,
  },
});
