import { StyleProp, Text, View, ViewStyle } from "react-native";

type NutrientsCard = {
  children: React.ReactNode;
  value: string;
  weight: string;
  style?: StyleProp<ViewStyle>;
};

export default function NutrientsCard({
  children,
  value,
  weight,
  style,
}: NutrientsCard) {
  return (
    <View style={style}>
      <Text style={{ fontWeight: "bold", marginBottom: "2%" }}>{children}</Text>
      <Text style={{ fontWeight: "bold", fontSize: 18, marginBottom: "2%" }}>
        {value}
      </Text>
      <Text style={{ fontSize: 18, marginBottom: "2%" }}>{weight}</Text>
    </View>
  );
}
