import { useState } from "react";
import { FlatList, Platform, Text, View } from "react-native";
import DataSelectionCard from "../../components/DateSelectionCard";
import GenerateRecipeCard from "../../components/GenerateRecipe";
import TodaysMealPlan from "../../components/TodaysMealPlan";
import TodayProgress from "../../components/TodaysProgress";

export default function Progress() {
  const [selectedDate, setSelectedDate] = useState();
  return (
    <FlatList
      data={[]}
      renderItem={() => null}
      ListHeaderComponent={
        <View
          style={{
            padding: 20,
            paddingTop: Platform?.OS === "ios" ? 40 : 25,
          }}
        >
          <Text
            style={{
              fontSize: 25,
              fontWeight: "bold",
            }}
          >
            Progress
          </Text>
          <DataSelectionCard setSelectedDate={setSelectedDate} />
          <TodaysMealPlan selectedDate={selectedDate} />
          <TodayProgress />
          <GenerateRecipeCard />
        </View>
      }
    />
  );
}
