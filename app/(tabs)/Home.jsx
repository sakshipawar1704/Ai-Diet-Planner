/*import { useRouter } from "expo-router";
import { useContext, useEffect } from "react";
import { ScrollView } from "react-native";
import GenerateRecipeCard from "../../components/GenerateRecipe";
import HomeHeader from "../../components/HomeHeader";
import TodaysMealPlan from "../../components/TodaysMealPlan";
import TodayProgress from "../../components/TodaysProgress";
import { UserContext } from "../../context/UserContext";

export default function Home() {
  const { user } = useContext(UserContext);
  const router = useRouter();

  useEffect(() => {
    if (!user || !user.weight) {
      router.replace("/preference"); // Redirect if weight not set
    }
  }, [user]);

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <HomeHeader />
      <TodayProgress />
      <GenerateRecipeCard />
      <TodaysMealPlan />
    </ScrollView>
  );
}*/

import { useRouter } from "expo-router";
import { useContext, useEffect } from "react";
import { FlatList, View } from "react-native";
import GenerateRecipeCard from "../../components/GenerateRecipe";
import HomeHeader from "../../components/HomeHeader";
import TodaysMealPlan from "../../components/TodaysMealPlan";
import TodayProgress from "../../components/TodaysProgress";
import { UserContext } from "../../context/UserContext";

export default function Home() {
  const { user } = useContext(UserContext);
  const router = useRouter();

  useEffect(() => {
    if (!user?.weight) {
      router.replace("/preference");
    }
  }, [user]);

  return (
    <FlatList
      data={[]} // no items, we just need a scrollable container
      renderItem={null} // no list items
      ListHeaderComponent={
        <View style={{ padding: 20 }}>
          <HomeHeader />
          <TodayProgress />
          <GenerateRecipeCard />
          <TodaysMealPlan /> {/* Safe to keep nested FlatLists here */}
        </View>
      }
      showsVerticalScrollIndicator={false}
    />
  );
}
