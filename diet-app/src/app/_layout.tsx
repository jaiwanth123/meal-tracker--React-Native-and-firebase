import { Stack } from "expo-router";
import { useContext } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import AuthProvider, { AuthContext } from "../context/AuthContext";

function RootNavigator() {
  const { user, loading } = useContext(AuthContext);
  if (loading) {
    return null;
  }
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!user}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>

      <Stack.Protected guard={!user}>
        <Stack.Screen name="Auth" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </GestureHandlerRootView>
  );
}
