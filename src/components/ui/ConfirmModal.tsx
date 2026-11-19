import React from "react";
import { Modal, StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing, typography } from "../../theme/theme";
import Button from "./Button";

type ConfirmModalProps = {
  visible: boolean;
  message: string;
  confirmText?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmModal({
  visible,
  message,
  confirmText = "Confirm",
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onCancel}>
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.actions}>
            <Button label="Cancel" variant="outline" onPress={onCancel} style={styles.action} />
            <Button label={confirmText} variant="primary" onPress={onConfirm} style={styles.action} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.xl,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.xl,
    width: "100%",
    maxWidth: 360,
  },
  message: {
    fontSize: typography.size.md,
    color: colors.text,
    fontFamily: typography.fontFamily.regular,
    marginBottom: spacing.lg,
    textAlign: "center",
  },
  actions: { flexDirection: "row", gap: spacing.md },
  action: { flex: 1 },
});
