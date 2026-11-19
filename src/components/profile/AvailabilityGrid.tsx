import React, { useState } from "react";
import { Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { colors, radius, spacing, typography } from "../../theme/theme";
import { Availability } from "../../types";
import Button from "../ui/Button";

const DAY_ORDER: (keyof Availability)[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const DAY_INITIALS = ["M", "T", "W", "T", "F", "S", "S"];

type AvailabilityGridProps = {
  availability: Availability;
  onChange: (availability: Availability) => void;
  editable?: boolean;
};

export default function AvailabilityGrid({ availability, onChange, editable = true }: AvailabilityGridProps) {
  const [activeDay, setActiveDay] = useState<keyof Availability | null>(null);
  const [draft, setDraft] = useState("");

  const openEditor = (day: keyof Availability) => {
    if (!editable) return;
    setActiveDay(day);
    setDraft(availability[day] === "-" ? "" : availability[day]);
  };

  const save = () => {
    if (!activeDay) return;
    onChange({ ...availability, [activeDay]: draft.trim() || "-" });
    setActiveDay(null);
  };

  return (
    <View>
      <Text style={styles.label}>AVAILABLE SCHEDULE</Text>
      <View style={styles.row}>
        {DAY_INITIALS.map((initial, i) => (
          <View key={i} style={styles.headerCell}>
            <Text style={styles.headerText}>{initial}</Text>
          </View>
        ))}
      </View>
      <View style={styles.row}>
        {DAY_ORDER.map((day) => {
          const value = availability[day];
          const active = value !== "-";
          return (
            <TouchableOpacity
              key={day}
              style={[styles.slot, active && styles.slotActive]}
              onPress={() => openEditor(day)}
            >
              <Text style={[styles.slotText, active && styles.slotTextActive]} numberOfLines={1}>
                {value}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Modal transparent visible={!!activeDay} animationType="fade" onRequestClose={() => setActiveDay(null)}>
        <View style={styles.overlay}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Set availability</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 9am-5pm"
              placeholderTextColor={colors.textMuted}
              value={draft}
              onChangeText={setDraft}
              autoFocus
            />
            <View style={styles.actions}>
              <Button label="Cancel" variant="outline" onPress={() => setActiveDay(null)} style={{ flex: 1 }} />
              <Button label="Save" onPress={save} style={{ flex: 1 }} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const CELL_SIZE = 36;

const styles = StyleSheet.create({
  label: { fontFamily: typography.fontFamily.bold, fontSize: typography.size.sm, color: colors.textMuted, letterSpacing: 0.5, marginBottom: spacing.sm },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: spacing.xs },
  headerCell: { width: CELL_SIZE, alignItems: "center" },
  headerText: { fontFamily: typography.fontFamily.bold, color: colors.textMuted, fontSize: typography.size.xs },
  slot: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  slotActive: { backgroundColor: colors.primaryTint, borderColor: colors.primary },
  slotText: { fontSize: 9, color: colors.textMuted, fontFamily: typography.fontFamily.regular },
  slotTextActive: { color: colors.primaryDark, fontFamily: typography.fontFamily.bold },
  overlay: { flex: 1, backgroundColor: colors.overlay, alignItems: "center", justifyContent: "center", padding: spacing.xl },
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.xl, width: "100%", maxWidth: 320 },
  cardTitle: { fontFamily: typography.fontFamily.bold, fontSize: typography.size.lg, color: colors.text, marginBottom: spacing.md },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.text,
    marginBottom: spacing.lg,
  },
  actions: { flexDirection: "row", gap: spacing.md },
});
