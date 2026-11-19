import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, spacing, typography } from "../../theme/theme";

type EmptyStateProps = {
  icon?: keyof typeof Ionicons.glyphMap;
  message: string;
};

export default function EmptyState({ icon = "file-tray-outline", message }: EmptyStateProps) {
  return (
    <View style={styles.wrapper}>
      <Ionicons name={icon} size={40} color={colors.textDisabled} />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.xxxl,
    gap: spacing.sm,
  },
  message: {
    color: colors.textMuted,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.regular,
  },
});
