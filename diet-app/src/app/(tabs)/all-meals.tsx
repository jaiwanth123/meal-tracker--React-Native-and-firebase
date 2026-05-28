import MealsList from "@/components/MealsList";
import useMeals from "@/hooks/UseMeals";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { Button } from "react-native-paper";

export default function Allmeals() {
  const { meals, setMeals, getmeals } = useMeals();

  useFocusEffect(
    useCallback(() => {
      getmeals();
    }, [getmeals]),
  );

  async function handleclearmeals() {
    try {
      Alert.alert(" Warning", "Do You want to clear the List?", [
        {
          text: "yes",
          onPress: async () => {
            await AsyncStorage.clear();
            setMeals([]);
          },
        },
        {
          text: "No",
          onPress: () => {},
        },
      ]);
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : String(error),
      );
    }
  }

  async function deletemeal(indexToDelete: number) {
    try {
      const updatedMeals = meals.filter((_, index) => index !== indexToDelete);

      await AsyncStorage.setItem("meals", JSON.stringify(updatedMeals));

      setMeals(updatedMeals);
    } catch (error) {
      Alert.alert("failed to delete");
    }
  }

  return (
    <ScrollView>
      <Text style={styles.title}> All meals</Text>

      {!meals || meals.length === 0 ? (
        <View>
          <Text style={styles.alttitle}>Add any meal Details</Text>
        </View>
      ) : (
        <MealsList meallist={meals} deletemeal={deletemeal}></MealsList>
      )}

      {meals && meals.length !== 0 && (
        <Button
          onPress={handleclearmeals}
          style={styles.clear}
          labelStyle={styles.clearbuttontext}
          mode="outlined"
        >
          Clear all meals
        </Button>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 100,
    fontSize: 40,
  },

  clear: {
    marginTop: 30,
    width: 200,
    marginLeft: 120,
  },

  clearbuttontext: {
    fontSize: 20,
  },

  alttitle: {
    marginTop: 300,
    marginLeft: 120,
    fontSize: 20,
  },
});
