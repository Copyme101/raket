import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, radius, spacing, typography } from "../../theme/theme";
import { User } from "../../types";
import Avatar from "./Avatar";

type MenuItem = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  destructive?: boolean;
};

type SideMenuProps = {
  visible: boolean;
  onClose: () => void;
  user: User | null;
  onOpenSettings: () => void;
  onLogout: () => void;
};

export default function SideMenu({
  visible,
  onClose,
  user,
  onOpenSettings,
  onLogout,
}: SideMenuProps) {
  const insets = useSafeAreaInsets();

  const items: MenuItem[] = [
    {
      icon: "settings-outline",
      label: "Settings & Privacy",
      onPress: () => {
        onClose();
        onOpenSettings();
      },
    },
    {
      icon: "log-out-outline",
      label: "Logout",
      onPress: () => {
        onClose();
        onLogout();
      },
      destructive: true,
    },
  ];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable
          style={[styles.panel, { paddingTop: insets.top + spacing.lg }]}
          onPress={() => {}}
        >
          <View style={styles.profileRow}>
            <Avatar name={user?.name} size={56} />
            <View style={styles.profileText}>
              <Text style={styles.name} numberOfLines={1}>
                {user?.name || "—"}
              </Text>
              <Text style={styles.email} numberOfLines={1}>
                {user?.email || ""}
              </Text>
              {user?.location ? (
                <View style={styles.locationRow}>
                  <Ionicons
                    name="location-outline"
                    size={13}
                    color={colors.textMuted}
                  />
                  <Text style={styles.location} numberOfLines={1}>
                    {user.location}
                  </Text>
                </View>
              ) : null}
            </View>
          </View>

          <View style={styles.divider} />

          {items.map((item) => (
            <TouchableOpacity
              key={item.label}
              style={styles.item}
              onPress={item.onPress}
            >
              <Ionicons
                name={item.icon}
                size={22}
                color={item.destructive ? colors.danger : colors.text}
              />
              <Text
                style={[
                  styles.itemLabel,
                  item.destructive && styles.itemLabelDestructive,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: colors.overlay, flexDirection: "row" },
  panel: {
    width: "78%",
    maxWidth: 320,
    height: "100%",
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    borderTopRightRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  profileText: { flex: 1 },
  name: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.lg,
    color: colors.text,
  },
  email: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
  },
  location: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.xs,
    color: colors.textMuted,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginBottom: spacing.sm,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  itemLabel: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.md,
    color: colors.text,
  },
  itemLabelDestructive: { color: colors.danger },
});
