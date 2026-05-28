import Feather from "@expo/vector-icons/Feather";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Fontisto from "@expo/vector-icons/Fontisto";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useRef } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function AddMeal() {
  const mealRef = useRef({
    mealName: "",
    calories: "",
    protein: "",
    carbs: "",
    fat: "",
  });

  async function handleAddMeal() {
    const createnewmeal = {
      mealname: mealRef.current.mealName,
      calories: mealRef.current.calories,
      protein: mealRef.current.protein,
      carbs: mealRef.current.carbs,
      fat: mealRef.current.fat,
    };
    if (
      createnewmeal.mealname == "" ||
      createnewmeal.calories == "" ||
      createnewmeal.protein == "" ||
      createnewmeal.carbs == "" ||
      createnewmeal.fat == "" ||
      createnewmeal.mealname == ""
    ) {
      Alert.alert("please fill all the inputs");
      return;
    }
    try {
      const existingmeals = await AsyncStorage.getItem("meals");

      const newmeallist = existingmeals ? JSON.parse(existingmeals) : [];
      newmeallist.push(createnewmeal);

      await AsyncStorage.setItem("meals", JSON.stringify(newmeallist));

      Alert.alert("sucess", "meal added", [
        {
          text: "ok",
          onPress: () => router.push("/all-meals"),
        },
      ]);
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : String(error),
      );
    }
  }

  return (
    <ScrollView>
      <Text style={styles.title}>Add Meal</Text>

      <View style={styles.inputcontainer}>
        <MaterialCommunityIcons name="food-variant" size={24} color="#8663F8" />
        <TextInput
          placeholder="Meal Name"
          onChangeText={(text) => {
            mealRef.current.mealName = text;
          }}
        />
      </View>

      <View style={styles.inputcontainer}>
        <Fontisto name="fire" size={24} color="orange" />
        <TextInput
          placeholder="Calories"
          onChangeText={(text) => {
            mealRef.current.calories = text;
          }}
        />
      </View>

      <View style={styles.container}>
        <View style={styles.smallinput}>
          <FontAwesome6 name="egg" size={24} color="lightgreen" />
          <TextInput
            placeholder="Protein"
            onChangeText={(text) => {
              mealRef.current.protein = text;
            }}
          />
        </View>
        <View style={styles.smallinput}>
          <MaterialIcons name="grass" size={24} color="blue" />
          <TextInput
            placeholder="Carbs"
            onChangeText={(text) => {
              mealRef.current.carbs = text;
            }}
          />
        </View>

        <View style={styles.smallinput}>
          <Feather name="droplet" size={24} color="yellow" />

          <TextInput
            placeholder="Fat"
            onChangeText={(text) => {
              mealRef.current.fat = text;
            }}
          />
        </View>
      </View>
      <Pressable style={styles.addmealbtnview} onPress={handleAddMeal}>
        <Ionicons name="add-circle-outline" size={24} color="white" />
        <Text style={styles.addmealbtntext}>Add Meal</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 120,
    fontSize: 30,
    marginLeft: 20,
    fontWeight: "bold",
  },

  inputcontainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: "7%",
    width: "90%",
    marginTop: "10%",
    marginLeft: "5%",
    boxShadow: "0 6px 12px rgba(0, 0, 0, 0.2)",
    height: "12%",
    paddingLeft: "5%",
    borderRadius: 10,
  },
  container: {
    justifyContent: "space-around",
    flexDirection: "row",
    marginTop: 30,
    height: "12%",
    width: "97%",
    marginLeft: "2%",
  },

  smallinput: {
    flexDirection: "row",
    justifyContent: "flex-start",
    gap: "8%",
    alignItems: "center",
    boxShadow: "0 6px 12px rgba(0, 0, 0, 0.2)",
    height: "100%",
    paddingLeft: "5%",
    borderRadius: 10,
  },
  button: {
    backgroundColor: "lightblue",
    width: 300,
    marginLeft: 74,
    marginTop: 40,
  },

  addmealbtntext: {
    color: "white",
    fontWeight: "bold",
  },
  addmealbtnview: {
    marginTop: "15%",
    marginLeft: "6%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F54927",
    width: "90%",
    height: "11%",
    borderRadius: 10,
    gap: "4%",
  },
});
