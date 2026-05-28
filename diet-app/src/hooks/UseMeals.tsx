import AsyncStorage from "@react-native-async-storage/async-storage";

import { useCallback, useState } from "react";
import { Alert } from "react-native";

export default function useMeals() {
  const [meals, setMeals] = useState<any[]>([]);

  const getmeals = useCallback(async () => {
    try {
      const data = await AsyncStorage.getItem("meals");
      setMeals(data ? JSON.parse(data) : []);
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : String(error),
      );
    }
  }, []);

  return {
    getmeals,
    setMeals,
    meals,
  };
}
