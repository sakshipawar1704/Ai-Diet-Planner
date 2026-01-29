import { useConvex } from "convex/react";
import moment from "moment/moment";
import { useContext, useEffect, useState } from "react";
import { Text, View } from "react-native";
import { RefreshDataContext } from "../context/RefreshDataContext";
import { UserContext } from "../context/UserContext";
import { api } from "../convex/_generated/api";
import Colors from "./../Shared/Colors";
export default function TodaysProgress() {
  const { user } = useContext(UserContext);
  const convex = useConvex();
  const [totalcaloriesConsumed, setTotalcaloriesConsumed] = useState(0);
  const { refreshData, setRefreshData } = useContext(RefreshDataContext);

  useEffect(() => {
    user && GetTotalcaloriesConsumed();
  }, [user, refreshData]);

  const GetTotalcaloriesConsumed = async () => {
    const result = await convex.query(api.MealPlan.GetTotalcaloriesConsumed, {
      date: moment().format("DD/MM/YYYY"),
      uid: user?._id,
    });
    setTotalcaloriesConsumed(result);
  };
  return (
    <View
      style={{
        marginTop: 15,
        padding: 15,
        backgroundColor: Colors.WHITE,
        borderRadius: 20,
        borderWidth: 2,
      }}
    >
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
          }}
        >
          Today&apos;s Goal
        </Text>
        <Text
          style={{
            fontSize: 18,
          }}
        >
          {moment().format("MMM DD, yyyy")}
        </Text>
      </View>
      <Text
        style={{
          fontSize: 30,
          fontWeight: "bold",
          textAlign: "center",
          marginTop: 10,
          color: Colors.PRIMARY,
        }}
      >
        {totalcaloriesConsumed} /{user?.calories} kcal
      </Text>
      <Text
        style={{
          textAlign: "center",
          marginTop: 2,
          fontSize: 16,
        }}
      >
        You&apos;r doing great!
      </Text>
      <View
        style={{
          backgroundColor: Colors.GRAY,
          height: 10,
          borderRadius: 99,
          marginTop: 15,
          opacity: 0.7,
        }}
      >
        <View
          style={{
            backgroundColor: Colors.PRIMARY,
            width: "70%",
            height: 10,
            borderRadius: 99,
          }}
        ></View>
      </View>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          marginTop: 5,
        }}
      >
        <Text>Calories Consumes</Text>
        <Text>Keep it up! 🔥</Text>
      </View>
    </View>
  );
}
