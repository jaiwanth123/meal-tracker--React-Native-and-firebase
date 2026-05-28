import { Alert, Share } from "react-native";

export default function useShare() {
  async function share(meals: any) {
    console.log("Pressed");
    try {
      await Share.share({
        message: ` Meals are ${meals.calories},  ${meals.fat} ,${meals.protein},${meals.carbs} `,
      });
    } catch (error) {
      Alert.alert("failed to share");
    }
  }
  return share;
}
