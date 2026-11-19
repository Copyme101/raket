import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, spacing, typography } from "../../theme/theme";

type IconAction = {
  icon: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
};

type TopBarProps = {
  title?: string;
  leftIcon?: IconAction;
  rightIcons?: IconAction[];
};

export default function TopBar({
  title = "Raket",
  leftIcon,
  rightIcons = [],
}: TopBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      <View style={styles.bar}>
        <View style={styles.side}>
          {leftIcon ? (
            <TouchableOpacity onPress={leftIcon.onPress} hitSlop={10}>
              <Ionicons name={leftIcon.icon} size={28} color={colors.text} />
            </TouchableOpacity>
          ) : null}
        </View>

        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>

        <View style={[styles.side, styles.rightSide]}>
          {rightIcons.map((action, idx) => (
            <TouchableOpacity
              key={idx}
              onPress={action.onPress}
              hitSlop={10}
              style={styles.iconSpacing}
            >
              <Ionicons name={action.icon} size={26} color={colors.text} />
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.surface },
  bar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  side: { minWidth: 32, flexDirection: "row", alignItems: "center" },
  rightSide: { justifyContent: "flex-end" },
  iconSpacing: { marginLeft: spacing.lg },
  title: {
    flex: 1,
    textAlign: "center",
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.xl,
    color: colors.primaryDark,
  },
});
