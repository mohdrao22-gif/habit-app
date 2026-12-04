import { getAuth, onAuthStateChanged } from "@react-native-firebase/auth";
import * as Notifications from "expo-notifications";
import { useEffect, useState } from "react";
import HabitsScreen from "./src/screens/HabitsScreen";
import LoginScreen from "./src/screens/LoginScreen";

// Configure how notifications appear when the app is open
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const auth = getAuth();
    const subscriber = onAuthStateChanged(auth, (user) => {
      setUser(user);
      if (user) {
        scheduleDailyReminder();
      }
    });
    return subscriber;
  }, []);

  const scheduleDailyReminder = async () => {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      console.log("Failed to get push token for push notification!");
      return;
    }

    // Schedule a daily notification at 8:00 PM
    await Notifications.cancelAllScheduledNotificationsAsync(); // Clear old ones
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Habit Tracker",
        body: "Don't forget to check off your habits today!",
      },
      trigger: {
        hour: 20,
        minute: 0,
        repeats: true,
      },
    });
  };

  if (!user) {
    return <LoginScreen onLogin={() => {}} />;
  }

  return <HabitsScreen />;
}
