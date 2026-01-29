/*import { ConvexProvider, ConvexReactClient } from "convex/react";
import { Stack } from "expo-router";
import { useState } from "react";
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { UserContext } from "../context/UserContext";
import { RefreshDataContext } from "./../context/RefreshDataContext";

export default function RootLayout() {
  const convexUrl = process.env.EXPO_PUBLIC_CONVEX_URL || "";
  const convex = new ConvexReactClient(convexUrl, {
    unsavedChangesWarning: false,
  });
  const [user, setUser] = useState();
  const [refreshData, setRefreshData] = useState();

  return (
    <GestureHandlerRootView style={styles.container}>
      <ConvexProvider client={convex}>
        <UserContext.Provider value={{ user, setUser }}>
          <RefreshDataContext.Provider value={{ refreshData, setRefreshData }}>
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="index" />
            </Stack>
          </RefreshDataContext.Provider>
        </UserContext.Provider>
      </ConvexProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
*/

import { ConvexProvider, ConvexReactClient } from "convex/react";
import { Stack } from "expo-router";
import { useState } from "react";
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { UserContext } from "../context/UserContext";
import { RefreshDataContext } from "./../context/RefreshDataContext";

export default function RootLayout() {
  const convexUrl = process.env.EXPO_PUBLIC_CONVEX_URL || "";
  const convex = new ConvexReactClient(convexUrl, {
    unsavedChangesWarning: false,
  });
  const [user, setUser] = useState();
  const [refreshData, setRefreshData] = useState();

  return (
    <GestureHandlerRootView style={styles.container}>
      <ConvexProvider client={convex}>
        <UserContext.Provider value={{ user, setUser }}>
          <RefreshDataContext.Provider value={{ refreshData, setRefreshData }}>
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="index" />
              <Stack.Screen name="(tabs)" />

              {/* Auth */}
              <Stack.Screen name="auth/SignIn" />
              <Stack.Screen name="auth/SignUp" />

              {/* Other Routes */}
              <Stack.Screen name="generate-ai-recipe/index" />
              <Stack.Screen name="preference/index" />
              <Stack.Screen name="recipe-detail/index" />
            </Stack>
          </RefreshDataContext.Provider>
        </UserContext.Provider>
      </ConvexProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
