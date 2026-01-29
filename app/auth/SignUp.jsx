import { useMutation } from "convex/react";
import { Link } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useContext, useState } from "react";
import { Alert, Image, Text, View } from "react-native";
import Button from "../../components/shared/Button";
import Input from "../../components/shared/Input";
import { UserContext } from "../../context/UserContext";
import { api } from "../../convex/_generated/api";
import { auth } from "../../services/FirebaseConfig";
export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const createNewUser = useMutation(api.Users.CreateNewUser);
  const { user, setUser } = useContext(UserContext);

  const onSignUp = async () => {
    if (!name || !email || !password) {
      Alert.alert("Missing Field", "Enter all fields");
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then(async (userCredential) => {
        // Signed up
        const user = userCredential.user;
        console.log(user);
        if (user) {
          try {
            const result = await createNewUser({
              name: name,
              email: email.trim().toLowerCase(),
            });
            console.log(result);
            setUser(result);
            Alert.alert("Success", "Account created successfully!");
            //Navigate to home screen - assuming router is available, but since it's not imported, maybe not needed
          } catch (convexError) {
            console.log("Convex error:", convexError);
            Alert.alert(
              "Error",
              "Failed to create user profile. Please try again."
            );
            // Optionally, delete the Firebase user if Convex fails
          }
        }
        // ...
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorMessage);
        if (errorCode === "auth/email-already-in-use") {
          Alert.alert("Error", "Email already in use. Please sign in instead.");
        } else {
          Alert.alert("Error", "Failed to create account. Please try again.");
        }
        // ..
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
        source={require("../../assets/images/logo.png")}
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
        Create New Account
      </Text>
      <View style={{ marginTop: 20, width: "100%" }}>
        <Input placeholder="Full Name" onChangeText={setName} />
        <Input placeholder="Email" onChangeText={setEmail} />
        <Input
          placeholder="Password"
          password={true}
          onChangeText={setPassword}
        />
      </View>
      <View style={{ marginTop: 15, width: "100%" }}>
        <Button title="Create Account" onPress={onSignUp} />
        <Text style={{ textAlign: "center", fontSize: 16, marginTop: 15 }}>
          Already have an Account?
        </Text>
        <Link href="/auth/SignIn">
          <Text
            style={{
              textAlign: "center",
              fontSize: 16,
              marginTop: 5,
              fontWeight: "bold",
            }}
          >
            Sign In Here
          </Text>
        </Link>
      </View>
    </View>
  );
}
