import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useRef } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Swipeable } from "react-native-gesture-handler";

type mealslisttype = {
  meallist: any[];
  deletemeal?: (key: number) => {};
};

export default function MealsList({ meallist, deletemeal }: mealslisttype) {
  const swipeableref = useRef<{ [key: number]: Swipeable | null }>({});
  const pendingDeleteIndex = useRef<number | null>(null);

  function handlerightaction() {
    return (
      <View style={styles.rightaction}>
        <MaterialCommunityIcons name="delete-forever" size={32} color="black" />
      </View>
    );
  }

  return (
    <>
      {meallist.length === 0 ? (
        <View>
          <Text style={styles.alttitle}>Add any meal Details</Text>
        </View>
      ) : (
        <View style={styles.maincontainer}>
          {meallist.map((item, key) => (
            <Swipeable
              ref={(ref) => {
                swipeableref.current[key] = ref;
              }}
              key={key}
              overshootLeft={false}
              overshootRight={false}
              renderRightActions={handlerightaction}
              onSwipeableOpen={(direction) => {
                if (direction === "right") {
                  pendingDeleteIndex.current = key;

                  swipeableref.current[key]?.close();
                }
              }}
              onSwipeableClose={() => {
                if (pendingDeleteIndex.current === key) {
                  pendingDeleteIndex.current = null;

                  deletemeal(key);
                }
              }}
            >
              <View style={styles.container1}>
                <Text style={styles.mealname}>{item.mealname}</Text>

                <View style={styles.container2}>
                  <Text>{item.calories} Kcal</Text>
                  <Text>{item.protein} P</Text>
                  <Text>{item.carbs} C</Text>
                  <Text>{item.fat} F</Text>
                </View>
              </View>
            </Swipeable>
          ))}
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  maincontainer: {
    marginTop: "3%",
    gap: "10%",
  },

  container1: {
    gap: "5%",
    marginLeft: "13%",
    justifyContent: "space-around",
    width: "70%",
    borderRadius: 10,
    backgroundColor: "white",
    boxShadow: "0 6px 12px rgba(0, 0, 0, 0.2)",
    elevation: 12,
    minHeight: 60,
    maxHeight: 80,
    minWidth: 230,
  },

  container2: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-around",
  },

  mealname: {
    marginLeft: 35,
    fontWeight: "bold",
    color: "#F54927",
  },

  alttitle: {
    marginTop: 30,
    fontSize: 20,
  },

  rightaction: {
    marginRight: "17%",
    width: "70%",
    justifyContent: "center",
    alignItems: "flex-end",
    backgroundColor: "#e53935",
    borderRadius: 10,
    height: "100%",
  },
});
