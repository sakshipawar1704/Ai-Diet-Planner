import {
  AnalyticsUpIcon,
  CookBookIcon,
  Login03Icon,
  ServingFoodIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react-native";
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { useContext } from "react";
import {
  FlatList,
  Image,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { UserContext } from "../../context/UserContext";
import Colors from "../../Shared/Colors";
import { auth } from "./../../services/FirebaseConfig";

const MenuOptions = [
  {
    title: "My Progress",
    icon: AnalyticsUpIcon,
    path: "/(tabs)/Progress",
  },
  {
    title: "Explore Recipes",
    icon: CookBookIcon,
    path: "/(tabs)/Meals",
  },
  {
    title: "Ai Recipes",
    icon: ServingFoodIcon,
    path: "/generate-ai-recipe",
  },

  {
    title: "Logout",
    icon: Login03Icon,
    path: "logout",
  },
];

export default function Profile() {
  const { user, setUser } = useContext(UserContext);
  const router = useRouter();

  const OnMenuOptionClick = (menu) => {
    if (menu.path === "logout") {
      signOut(auth)
        .then(() => {
          console.log("SIGNOUT successful");
          setUser(null); // Clear user context

          // Redirect to landing page (app/index.jsx)
          router.replace("/app/index");
        })
        .catch((err) => {
          console.error("SignOut error:", err);
        });
      return;
    }
    router.push(menu?.path);
  };

  return (
    <View
      style={{
        padding: 20,
        paddingTop: Platform?.OS === "ios" ? 40 : 30,
        gap: 10,
      }}
    >
      <Text
        style={{
          fontSize: 25,
          fontWeight: "bold",
          gap: 10,
        }}
      >
        Profile
      </Text>
      <View
        style={{
          display: "flex",
          alignItems: "center",
          marginTop: 15,
        }}
      >
        <Image
          source={require("./../../assets/images/user.png")}
          style={{
            width: 80,
            height: 80,
            borderRadius: 99,
            gap: 10,
          }}
        />
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            marginTop: 5,
            gap: 10,
          }}
        >
          {user?.name}
        </Text>
        <Text
          style={{
            fontSize: 16,
            fontWeight: "500", // valid fontWeight
            color: Colors.GRAY, // color goes here            marginTop: 5,
            gap: 10,
          }}
        >
          {user?.email}
        </Text>
      </View>
      <FlatList
        data={MenuOptions}
        style={{
          marginTop: 20,
        }}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            onPress={() => OnMenuOptionClick(item)}
            style={{
              display: "flex",
              flexDirection: "row",
              gap: 15,
              alignItems: "center",
              padding: 15,
              borderWidth: 0.2,
              marginTop: 5,
              borderRadius: 15,
              backgroundColor: Colors.PRIMARY,
              elevation: 1,
            }}
          >
            <HugeiconsIcon
              icon={item.icon}
              size={35}
              color={Colors.SECONDARY}
            />
            <Text
              style={{
                fontSize: 20,
                fontWeight: "500",
                color: Colors.WHITE,
                gap: 10,
              }}
            >
              {item.title}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
