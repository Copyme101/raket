import { Redirect, Stack } from "expo-router";
import { useAuthContext } from "../../src/context/AuthContext";

export default function AuthLayout() {
  const { user, checkingSession } = useAuthContext();

  if (checkingSession) return null;
  if (user) return <Redirect href="/" />;

  return <Stack screenOptions={{ headerShown: false }} />;
}
