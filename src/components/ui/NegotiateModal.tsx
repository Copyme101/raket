import React, { useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { colors, radius, spacing, typography } from "../../theme/theme";
import Button from "./Button";

type NegotiateModalProps = {
  visible: boolean;
  onSend: (note: string) => void;
  onCancel: () => void;
};

export default function NegotiateModal({
  visible,
  onSend,
  onCancel,
}: NegotiateModalProps) {
  const [note, setNote] = useState("");

  const handleSend = () => {
    onSend(note.trim());
    setNote("");
  };

  const handleCancel = () => {
    setNote("");
    onCancel();
  };

  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={handleCancel}
    >
      <Pressable style={styles.overlay} onPress={handleCancel}>
        <Pressable style={styles.card} onPress={() => {}}>
          <Text style={styles.title}>Negotiate</Text>
          <Text style={styles.subtitle}>
            Add any details for the worker (optional) - the job you have in
            mind, hours, or anything else.
          </Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Need help this Saturday, 8am-12pm..."
            placeholderTextColor={colors.textMuted}
            value={note}
            onChangeText={setNote}
            multiline
          />
          <View style={styles.actions}>
            <Button
              label="Cancel"
              variant="outline"
              onPress={handleCancel}
              style={styles.actionBtn}
            />
            <Button
              label="Send"
              variant="primary"
              onPress={handleSend}
              style={styles.actionBtn}
            />
          </View>
        </Pressable>
      </Pressable>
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
    maxWidth: 380,
  },
  title: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.lg,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.sm,
    color: colors.textMuted,
    marginBottom: spacing.md,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 80,
    textAlignVertical: "top",
    fontFamily: typography.fontFamily.regular,
    color: colors.text,
    marginBottom: spacing.lg,
  },
  actions: { flexDirection: "row", gap: spacing.md },
  actionBtn: { flex: 1 },
});
