import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, spacing } from "../../theme/theme";

type Tab = "home" | "search" | "profile";

const TABS: {
  key: Tab;
  icon: keyof typeof Ionicons.glyphMap;
  route: string;
}[] = [
  { key: "home", icon: "home-outline", route: "/" },
  { key: "search", icon: "search-outline", route: "/search" },
  { key: "profile", icon: "person-outline", route: "/me" },
];

export default function BottomNav({ active }: { active: Tab }) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.safe,
        { paddingBottom: Math.max(insets.bottom, spacing.xs) },
      ]}
    >
      <View style={styles.bar}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            onPress={() => router.push(tab.route as any)}
            hitSlop={10}
          >
            <Ionicons
              name={tab.icon}
              size={30}
              color={active === tab.key ? colors.primary : colors.text}
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  bar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: spacing.sm,
  },
});
