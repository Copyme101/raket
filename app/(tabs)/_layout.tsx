import { Redirect, Stack } from "expo-router";
import { useAuthContext } from "../../src/context/AuthContext";

export default function TabsLayout() {
  const { user, checkingSession } = useAuthContext();

  if (checkingSession) return null;
  if (!user) return <Redirect href="/login" />;

  return <Stack screenOptions={{ headerShown: false }} />;
}
