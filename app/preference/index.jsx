import {
  Dumbbell01Icon,
  FemaleSymbolIcon,
  MaleSymbolIcon,
  PlusSignSquareIcon,
  WeightScaleIcon,
} from "@hugeicons/core-free-icons";

import { HugeiconsIcon } from "@hugeicons/react-native";
import { useMutation } from "convex/react";
import { useRouter } from "expo-router";
import { useContext, useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Button from "../../components/shared/Button";
import Input from "../../components/shared/Input";
import { UserContext } from "../../context/UserContext";
import { api } from "../../convex/_generated/api";
import { CalculateCaloriesAI } from "../../services/AiModel";
import Colors from "../../Shared/Colors";
import Prompt from "../../Shared/Prompt";

export default function Preferance() {
  const [weight, setWeight] = useState();
  const [height, setHeight] = useState();
  const [gender, setGender] = useState();
  const [goal, setGoal] = useState();
  const { user, setUser } = useContext(UserContext);
  const router = useRouter();
  console.log("USER CONTEXT:", user);
  const UpdateUserPref = useMutation(api.Users.UpdateUserPref);
  const OnContinue = async () => {
    if (!weight || !height || !gender) {
      Alert.alert("Fill All details", "Enter all details to continue");
      return;
    }

    if (!user || !user._id) {
      Alert.alert("User not logged in", "Please sign in first");
      return;
    }

    const data = {
      uid: user._id,
      weight: String(weight),
      height: String(height),
      gender: gender,
      goal: goal,
    };
    //Calculate Calories using Ai
    const PROMPT = JSON.stringify(data) + Prompt.CALORIES_PROMPT;
    console.log(PROMPT);
    const AIResult = await CalculateCaloriesAI(PROMPT);
    if (AIResult?.calories && AIResult?.proteins) {
      console.log("✅ AI Result:", AIResult);
      const result = await UpdateUserPref({
        ...data,
        ...AIResult, // calories & proteins
      });

      setUser((prev) => ({
        ...prev,
        ...data,
        calories: AIResult.calories,
        proteins: AIResult.proteins,
      }));

      //  router.replace("/(tabs)/test");
      router.replace("/(tabs)/Home");
    } else {
      console.warn("⚠️ AI did not return expected data:", AIResult);
    }
    //  console.log(data)
  };

  return (
    <View
      style={{
        padding: 20,
        backgroundColor: Colors.WHITE,
        height: "100%",
      }}
    >
      <Text
        style={{
          textAlign: "center",
          fontSize: 30,
          fontWeight: "bold",
          marginTop: 30,
        }}
      >
        Tell us about Yourself
      </Text>
      <Text
        style={{
          fontSize: 16,
          textAlign: "center",
          color: Colors.GRAY,
        }}
      >
        This help us create your personalized meal plan
      </Text>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          gap: 10,
        }}
      >
        <View
          style={{
            flex: 1,
          }}
        >
          <Input
            placeholder={"e.g 70"}
            label="Weight(kg)"
            onChangeText={setWeight}
          />
        </View>
        <View
          style={{
            flex: 1,
          }}
        >
          <Input
            placeholder={"e.g 5.10"}
            label="Height(ft)"
            onChangeText={setHeight}
          />
        </View>
      </View>

      <View
        style={{
          marginTop: 20,
        }}
      >
        <Text
          style={{
            fontWeight: "medium",
            fontSize: 18,
          }}
        >
          Gender
        </Text>

        <View
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 10,
          }}
        >
          <TouchableOpacity
            onPress={() => setGender("Male")}
            style={{
              borderWidth: 1,
              padding: 15,
              borderColor: gender === "Male" ? Colors.PRIMARY : Colors.GRAY,
              borderRadius: 10,
              flex: 1,
              alignItems: "center",
            }}
          >
            <HugeiconsIcon
              icon={MaleSymbolIcon}
              size={40}
              color={Colors.BLUE}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setGender("Female")}
            style={{
              borderWidth: 1,
              padding: 15,
              borderColor: gender === "Female" ? Colors.PRIMARY : Colors.GRAY,
              borderRadius: 10,
              flex: 1,
              alignItems: "center",
            }}
          >
            <HugeiconsIcon
              icon={FemaleSymbolIcon}
              size={40}
              color={Colors.PINK}
            />
          </TouchableOpacity>
        </View>
      </View>

      <View
        style={{
          marginTop: 15,
        }}
      >
        <Text
          style={{
            fontWeight: "medium",
            fontSize: 18,
          }}
        >
          What is Your Goal?
        </Text>
        <TouchableOpacity
          onPress={() => setGoal("Weight Loss")}
          style={[
            styles.goalCotainer,
            {
              borderColor:
                goal === "Weight Loss" ? Colors.PRIMARY : Colors.GRAY,
            },
          ]}
        >
          <HugeiconsIcon icon={WeightScaleIcon} />
          <View>
            <Text style={styles.goalText}>Weight Loss</Text>
            <Text>Reduce body fat & Get leaner</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setGoal("Muscle Gain")}
          style={[
            styles.goalCotainer,
            {
              borderColor:
                goal === "Muscle Gain" ? Colors.PRIMARY : Colors.GRAY,
            },
          ]}
        >
          <HugeiconsIcon icon={Dumbbell01Icon} />
          <View>
            <Text style={styles.goalText}>Muscle Gain</Text>
            <Text>Build Muscle & get Stronger</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setGoal("Weight Gain")}
          style={[
            styles.goalCotainer,
            {
              borderColor:
                goal === "Weight Gain" ? Colors.PRIMARY : Colors.GRAY,
            },
          ]}
        >
          <HugeiconsIcon icon={PlusSignSquareIcon} />
          <View>
            <Text style={styles.goalText}>Weight Gain</Text>
            <Text>Increase healthy body mass</Text>
          </View>
        </TouchableOpacity>
      </View>
      <View
        style={{
          marginTop: 15,
        }}
      >
        <Button title={"Continue"} onPress={OnContinue} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  goalText: {
    fontSize: 20,
    fontWeight: "bold",
  },
  goalSubText: {
    color: Colors.GRAY,
  },
  goalCotainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    padding: 15,
    borderWidth: 1,
    borderColor: Colors.GRAY,
    borderRadius: 15,
    marginTop: 10,
  },
});
