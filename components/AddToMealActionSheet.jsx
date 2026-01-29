import { Coffee02Icon, MoonIcon, SunIcon } from "@hugeicons/core-free-icons";

import { HugeiconsIcon } from "@hugeicons/react-native";
import { useMutation } from "convex/react";
import { useContext, useState } from "react";
import { Alert, FlatList, Text, TouchableOpacity, View } from "react-native";
import Colors from "../Shared/Colors";
import Button from "../components/shared/Button";
import { UserContext } from "../context/UserContext";
import { api } from "../convex/_generated/api";
import DateSelectionCard from "./DateSelectionCard";
export default function AddToMealActionSheet({
  recipeDetail,
  hideActionSheet,
}) {
  const [dataList, setDataList] = useState([]);
  const [selectedDate, setSelectedDate] = useState();
  const [selectedMeal, setSelectedMeal] = useState("");
  const CreateMealPlan = useMutation(api.MealPlan.CreateMealPlan);
  const { user } = useContext(UserContext);
  const mealOptions = [
    { title: "Breakfast", icon: Coffee02Icon },
    { title: "Lunch", icon: SunIcon },
    { title: "Dinner", icon: MoonIcon },
  ];

  const AddToMealPlan = async () => {
    if (!selectedDate && !selectedMeal) {
      Alert.alert("Error!", "Please Select All Details");
      return;
    }
    const result = await CreateMealPlan({
      date: selectedDate,
      mealType: selectedMeal,
      recipeId: recipeDetail?._id,
      uid: user?._id,
    });

    console.log(result);

    Alert.alert("Added!", "Added to Meal Plan");
    hideActionSheet();
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold", textAlign: "center" }}>
        Add to Meal Plan
      </Text>

      {/* ----------------- DATE SECTION ----------------- */}

      <Text
        style={{
          fontSize: 18,
          fontWeight: "bold",
          marginTop: 20,
          marginBottom: 10,
        }}
      >
        Select Meal
      </Text>
      <DateSelectionCard setSelectedDate={setSelectedDate} />

      <FlatList
        data={mealOptions}
        numColumns={3}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => setSelectedMeal(item.title)}
            style={{
              flex: 1,
              alignItems: "center",
              padding: 12,
              borderWidth: 1,
              borderRadius: 12,
              margin: 5,
              backgroundColor:
                selectedMeal === item.title ? Colors.SECONDARY : Colors.WHITE,
              borderColor:
                selectedMeal === item.title ? Colors.PRIMARY : Colors.GRAY,
            }}
          >
            <HugeiconsIcon icon={item.icon} size={26} color={Colors.PRIMARY} />
            <Text style={{ marginTop: 5, fontSize: 16, fontWeight: "bold" }}>
              {item.title}
            </Text>
          </TouchableOpacity>
        )}
      />
      <View
        style={{
          marginTop: 15,
        }}
      >
        <Button title={"+ Add to Meal Plan"} onPress={AddToMealPlan} />

        <TouchableOpacity
          onPress={() => hideActionSheet()}
          style={{
            padding: 15,
          }}
        >
          <Text
            style={{
              textAlign: "center",
              fontSize: 20,
            }}
          >
            Cancel
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
