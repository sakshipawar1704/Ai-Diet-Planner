import { UserContext } from "@/context/UserContext";
import { api } from "@/convex/_generated/api";
import { useConvex } from "convex/react";
import { useRouter } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { useContext, useEffect } from "react";
import { Dimensions, Image, Text, View } from "react-native";
import Color from "../Shared/Colors";
import Button from "../components/shared/Button";
import { auth } from "./../services/FirebaseConfig";

export default function Index() {
  const router = useRouter();
  const { user, setUser } = useContext(UserContext);
  const convex = useConvex();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (userInfo) => {
      if (!userInfo) {
        console.log("Firebase user: null");
        return;
      }

      if (!userInfo.email) {
        console.log("User logged in but no email. Waiting...");
        return;
      }

      console.log("Firebase user:", userInfo.email);

      // 1️⃣ Try to get user from Convex
      let userData = await convex.query(api.Users.GetUser, {
        email: userInfo.email,
      });

      console.log("Convex user:", userData);

      // 2️⃣ If user does NOT exist → create it
      if (!userData) {
        console.log("User not found → creating new user...");

        userData = await convex.mutation(api.Users.CreateNewUser, {
          email: userInfo.email,
          name: userInfo.name || "Unknown",
        });

        console.log("User created:", userData);
      }

      // 3️⃣ Now set user
      setUser(userData);

      // 4️⃣ Check completeness
      const isIncomplete =
        !userData.weight ||
        !userData.height ||
        !userData.gender ||
        !userData.goal;

      if (isIncomplete) {
        router.replace("/preference");
      } else {
        router.replace("/(tabs)/Home");
      }
    });

    return () => unsubscribe();
  }, []);

  /*useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (userInfo) => {
      // Check if userInfo exists first
      if (!userInfo) {
        console.log("Firebase user: null");
        // Optional: stay on landing page until "Get Started" is pressed
        return;
      }

      // Now safe to access email
      if (!userInfo.email) {
        console.log("User logged in but no email. Waiting...");
        return;
      }

      console.log("Firebase user:", userInfo.email);

      // Fetch user from Convex
      const userData = await convex.query(api.Users.GetUser, {
        email: userInfo.email,
      });

      console.log("Convex user:", userData);

      setUser(userData);
      const isIncomplete =
        !userData ||
        !userData.weight ||
        !userData.height ||
        !userData.gender ||
        !userData.goal;

      // Navigate based on profile completeness
      if (isIncomplete) {
        router.replace("/auth/preference");
      } else {
        router.replace("/(tabs)/Home");
      }

      //  router.replace("/test");
    });

    return () => unsubscribe();
  }, []);*/

  return (
    <View style={{ flex: 1 }}>
      <Image
        source={require("./../assets/images/landing.jpg")}
        style={{ width: "100%", height: Dimensions.get("screen").height }}
      />
      <View
        style={{
          position: "absolute",
          height: Dimensions.get("screen").height,
          backgroundColor: "#0707075e",
          width: "100%",
          display: "flex",
          alignItems: "center",
          padding: 20,
        }}
      >
        <Image
          source={require("./../assets/images/logo.png")}
          style={{ width: 150, height: 150, marginTop: 100 }}
        />
        <Text style={{ fontSize: 30, fontWeight: "bold", color: Color.WHITE }}>
          AI Diet Planner
        </Text>
        <Text
          style={{
            textAlign: "center",
            marginHorizontal: 20,
            fontSize: 20,
            color: Color.WHITE,
            marginTop: 15,
            opacity: 0.8,
          }}
        >
          Craft delicious, healthy meal plans tailored just for you. Achieve
          your goals with ease!
        </Text>
      </View>
      <View
        style={{
          position: "absolute",
          width: "100%",
          bottom: 25,
          padding: 20,
        }}
      >
        <Button
          title={"Get Started"}
          onPress={() => router.push("/auth/SignIn")}
        />
      </View>
    </View>
  );
}
