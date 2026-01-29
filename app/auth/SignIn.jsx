import { useConvex } from "convex/react";
import { Link, useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useContext, useState } from "react";
import { Alert, Image, Text, View } from "react-native";
import Button from "../../components/shared/Button";
import Input from "../../components/shared/Input";
import { UserContext } from "../../context/UserContext";
import { api } from "../../convex/_generated/api";
import { auth } from "../../services/FirebaseConfig";

export default function SignIn() {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const router = useRouter();
  const convex = useConvex();
  const { user, setUser } = useContext(UserContext);

  const onSignIn = () => {
    if (!email || !password) {
      Alert.alert("Missing Field", "Enter All Field Value");
      return;
    }

    signInWithEmailAndPassword(auth, email.trim().toLowerCase(), password)
      .then(async (userCredential) => {
        const firebaseUser = userCredential.user;

        const userData = await convex.query(api.Users.GetUser, {
          email: email.trim().toLowerCase(),
        });

        if (!userData || !userData._id) {
          console.log("❌ User not found in DB");
          Alert.alert("Error", "User profile not found. Please sign up first.");
          return;
        }

        console.log("SIGNED IN USER:", userData);

        // 🔥 STORE USER FIRST
        setUser(userData);

        // 🔥 THEN NAVIGATE TO THE APP
        router.replace("/(tabs)/Home");
      })
      .catch((error) => {
        console.log(error.message);
        Alert.alert("Login Failed", "Invalid email or password");
      });
  };

  return (
    <View
      style={{
        display: "flex",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Image
        source={require("./../../assets/images/logo.png")}
        style={{
          width: 180,
          height: 180,
          marginTop: 60,
        }}
      />
      <Text
        style={{
          fontSize: 35,
          fontWeight: "bold",
          marginTop: -20,
        }}
      >
        Welcome Back
      </Text>
      <View
        style={{
          marginTop: 20,
          width: "100%",
        }}
      >
        <Input placeholder={"Email"} onChangeText={setEmail} />
        <Input
          placeholder={"Password"}
          password={true}
          onChangeText={setPassword}
        />
      </View>
      <View
        style={{
          marginTop: 15,
          width: "100%",
        }}
      >
        <Button title={"Sign In"} onPress={() => onSignIn()} />

        <Text
          style={{
            textAlign: "center",
            fontSize: 16,
            marginTop: 15,
          }}
        >
          Do not have an Account?{" "}
        </Text>
        <Link href={"/auth/SignUp"}>
          <Text
            style={{
              textAlign: "center",
              fontSize: 16,
              marginTop: 5,
              fontWeight: "bold",
            }}
          >
            Create New Account
          </Text>
        </Link>
      </View>
    </View>
  );
}
