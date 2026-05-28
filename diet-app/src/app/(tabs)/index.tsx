import MealsList from "@/components/MealsList";
import NutrientsCard from "@/components/NutrientsCard";
import useCopy from "@/hooks/useCopy";
import useMeals from "@/hooks/UseMeals";
import useNotification from "@/hooks/useNotification";
import useShare from "@/hooks/useShare";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Octicons from "@expo/vector-icons/Octicons";
import { useFocusEffect } from "@react-navigation/native";
import { signOut } from "firebase/auth";
import { scale } from "react-native-size-matters";
import { auth } from "../../../firebaseConfig";

import { useCallback, useState } from "react";

import { Pressable, StyleSheet, Switch, Text, View } from "react-native";

export default function Index() {
  const { meals, getmeals } = useMeals();

  const handlecopy = useCopy();

  const { setRemainder, cancelReminder } = useNotification();

  const share = useShare();

  useFocusEffect(
    useCallback(() => {
      getmeals();
    }, [getmeals]),
  );

  const date = new Date();

  const formatted = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const totalMacros = meals.reduce(
    (totals, meal) => {
      totals.calories += Number(meal.calories);
      totals.protein += Number(meal.protein);
      totals.carbs += Number(meal.carbs);
      totals.fat += Number(meal.fat);

      return totals;
    },
    {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
    },
  );

  const [enabled, setenabled] = useState<boolean>(false);

  function handletoggle(value: boolean) {
    setenabled(value);

    if (value) {
      setRemainder();
    } else {
      cancelReminder();
    }
  }

  async function signout() {
    await signOut(auth);
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Macrozone</Text>

          <Text>{formatted}</Text>
        </View>

        <Pressable onPress={() => share(totalMacros)}>
          <Feather name="share" size={24} color="black" />
        </Pressable>
      </View>

      <View style={styles.grid}>
        <View style={styles.griditem}>
          <FontAwesome5 name="fire-alt" size={24} color="red" />

          <NutrientsCard
            weight={"2000Kcal"}
            value={totalMacros.calories}
            style={styles.griditemtext}
          >
            calories
          </NutrientsCard>
        </View>

        <View style={styles.griditem}>
          <FontAwesome6 name="egg" size={24} color="lightgreen" />

          <NutrientsCard
            style={styles.griditemtext}
            weight={"150g"}
            value={totalMacros.protein}
          >
            Protein
          </NutrientsCard>
        </View>

        <View style={styles.griditem}>
          <MaterialIcons name="grass" size={24} color="blue" />

          <NutrientsCard
            style={styles.griditemtext}
            weight={"250g"}
            value={totalMacros.carbs}
          >
            carbs
          </NutrientsCard>
        </View>

        <View style={styles.griditem}>
          <Feather name="droplet" size={24} color="yellow" />

          <NutrientsCard
            style={styles.griditemtext}
            weight={"65g"}
            value={totalMacros.fat}
          >
            fat
          </NutrientsCard>
        </View>
      </View>

      <View style={styles.toolsview}>
        <View style={styles.tools}>
          <Text style={{ fontSize: 15 }}>Copy Summary</Text>

          <Pressable onPress={() => handlecopy(totalMacros)}>
            <FontAwesome6 name="copy" size={24} color="#F54927" />
          </Pressable>
        </View>

        <View style={styles.tools}>
          <Text style={{ fontSize: 15 }}>Meal Reminders</Text>

          <Switch
            trackColor={{ false: "red", true: "green" }}
            value={enabled}
            onValueChange={handletoggle}
            style={{ marginTop: "2%" }}
          />
        </View>
      </View>

      <View style={styles.recentmealsview}>
        <Text style={styles.recentmealstitle}>Recent Meal</Text>

        <MealsList meallist={meals.slice(-1)} />
      </View>

      <Pressable style={styles.signoutbtnview} onPress={signout}>
        <Octicons name="sign-out" size={24} color="white" />

        <Text style={styles.signoutbtntext}>Sign Out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: scale(80),
    width: "90%",
    marginLeft: "4%",
  },

  title: {
    fontSize: 30,
    color: "#F54927",
    fontWeight: "bold",
  },

  grid: {
    height: 300,
    marginTop: "8%",
    flexDirection: "row",
    flexWrap: "wrap",
    alignContent: "space-around",
    justifyContent: "space-around",

    borderRadius: 10,
    borderColor: "grey",
    width: "90%",
    marginLeft: scale(18),
  },

  progressbar: {
    height: 8,
    borderRadius: 10,
    width: "70%",
    marginTop: 8,
    alignSelf: "center",
  },

  griditemtext: {
    flexDirection: "column",
    justifyContent: "space-around",
  },

  griditem: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "45%",
    paddingRight: "4%",
    paddingTop: "4%",
    boxShadow: "0 6px 12px rgba(0, 0, 0, 0.2)",
    height: "45%",
    borderRadius: "10%",
    paddingBottom: "2%",
    backgroundColor: "white",
  },

  recentmealstitle: {
    fontWeight: "bold",
    fontSize: 30,
  },

  recentmealsview: {
    marginTop: "10%",
    marginLeft: "5%",
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    gap: "4%",

    height: "16%",
    width: "80%",
  },

  tools: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    marginRight: "40%",
    boxShadow: "0 6px 12px rgba(0, 0, 0, 0.2)",
    height: "60%",
    width: "90%",
    borderRadius: 10,
    padding: "1%",
    backgroundColor: "white",
  },

  toolsview: {
    marginTop: "3%",
    height: "10%",
    justifyContent: "flex-start",
    gap: "10%",
    marginLeft: "8%",
  },

  signoutbtntext: {
    color: "white",
    fontWeight: "bold",
  },
  signoutbtnview: {
    marginTop: 20,
    marginLeft: "8%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F54927",
    width: "85%",
    height: "5%",
    borderRadius: 10,
    gap: "5%",
  },
});
