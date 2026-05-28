import * as Clipboard from "expo-clipboard";
import { Alert } from "react-native";

export default function useCopy() {
  type mealtype = {
    mealname: string;
    calories: string;
    fat: number;
    carbs: number;
    protein: number;
  };
  async function handlecopy(totalMacros: mealtype) {
    const summary = `Total Calories: ${totalMacros.calories}, Protein: ${totalMacros.protein}g, Carbs: ${totalMacros.carbs}g, Fat: ${totalMacros.fat}g`;
    await Clipboard.setStringAsync(summary);
    Alert.alert(
      "Copied!",
      "The macro summary has been copied to your clipboard.",
    );
  }

  return handlecopy;
}
