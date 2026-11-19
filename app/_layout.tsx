import {
  Poppins_400Regular,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider } from "../src/context/AuthContext";
import { colors } from "../src/theme/theme";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Poppins_400Regular, Poppins_700Bold });

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <KeyboardProvider>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: colors.background },
            }}
          >
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="post" options={{ presentation: "card" }} />
            <Stack.Screen name="messages" options={{ presentation: "card" }} />
            <Stack.Screen name="chat/[id]" options={{ presentation: "card" }} />
            <Stack.Screen name="profile/[id]" options={{ presentation: "card" }} />
            <Stack.Screen name="results/jobs" options={{ presentation: "card" }} />
            <Stack.Screen name="results/workers" options={{ presentation: "card" }} />
          </Stack>
        </KeyboardProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}