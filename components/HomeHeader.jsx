import { useContext } from "react";
import { Image, Text, View } from "react-native";
import { UserContext } from "../context/UserContext";

export default function HomeHeader() {
  const { user } = useContext(UserContext);
  return (
    <View
      style={{
        padding: 15,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 15,
      }}
    >
      <Image
        source={require("./../assets/images/user.png")}
        style={{
          width: 50,
          height: 50,
          borderRadius: 25,
        }}
      />
      <View>
        <Text
          style={{
            fontSize: 20,
          }}
        >
          Hello, 👋
        </Text>
        <Text
          style={{
            fontSize: 23,
            fontWeight: "bold",
          }}
        >
          {user?.name}
        </Text>
      </View>
    </View>
  );
}
