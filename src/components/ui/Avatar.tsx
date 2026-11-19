import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, typography } from "../../theme/theme";

type AvatarProps = {
  name?: string;
  size?: number;
};

export default function Avatar({ name, size = 44 }: AvatarProps) {
  const initial = name?.trim()?.charAt(0)?.toUpperCase() || "?";
  return (
    <View
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <Text style={[styles.text, { fontSize: size * 0.42 }]}>{initial}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    backgroundColor: colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: colors.primaryDark,
    fontFamily: typography.fontFamily.bold,
  },
});
