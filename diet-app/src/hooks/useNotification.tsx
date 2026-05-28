import * as Notifications from "expo-notifications";
import { useEffect } from "react";
import { Alert } from "react-native";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function useNotification() {
  useEffect(() => {
    requestPermission();
  }, []);

  async function requestPermission() {
    const { status } = await Notifications.requestPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Warning", "Permission denied for notifications", [
        {
          text: "Ok",
          onPress: () => {},
        },
      ]);
    }
  }

  async function setRemainder() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Eat and Add the Meal",
        body: "Stay Fit",
        sound: true,
      },

      trigger: {
        seconds: 10,
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      },
    });

    setTimeout(() => {
      Alert.alert("Reminder Notification is set Successfully");
    }, 1300);
  }

  async function cancelReminder() {
    await Notifications.cancelAllScheduledNotificationsAsync();

    setTimeout(() => {
      Alert.alert("Reminder Notification is cancelled Successfully");
    }, 1300);
  }
  return {
    setRemainder,
    cancelReminder,
  };
}
