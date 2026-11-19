import { Ionicons } from "@expo/vector-icons";
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors, radius, spacing, typography } from "../../theme/theme";
import { ScheduleEntry } from "../../types";

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

type ScheduleBuilderProps = {
  schedule: ScheduleEntry[];
  onAdd: (entry: ScheduleEntry) => void;
  onRemove: (index: number) => void;
};

export default function ScheduleBuilder({ schedule, onAdd, onRemove }: ScheduleBuilderProps) {
  const [shift, setShift] = useState<"AM" | "PM">("AM");
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (event.type === "dismissed" || !selectedDate) return;

    const date = selectedDate.toLocaleDateString("en-US", {
      month: "numeric",
      day: "numeric",
      year: "numeric",
    });
    const day = DAY_NAMES[selectedDate.getDay()];

    onAdd({ date, day, shift });
  };

  return (
    <View>
      <Text style={styles.label}>SCHEDULE</Text>

      {/* AM/PM selector */}
      <View style={styles.shiftRow}>
        {(["AM", "PM"] as const).map((option) => (
          <TouchableOpacity
            key={option}
            onPress={() => setShift(option)}
            style={[styles.shiftBtn, shift === option && styles.shiftBtnActive]}
          >
            <Text style={[styles.shiftBtnText, shift === option && styles.shiftBtnTextActive]}>
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.addDateBtn} onPress={() => setShowDatePicker(true)}>
        <Ionicons name="calendar-outline" size={16} color={colors.primary} />
        <Text style={styles.addDateBtnText}>Add Date</Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={new Date()}
          mode="date"
          display="default"
          minimumDate={new Date()}
          onChange={handleDateChange}
        />
      )}

      {schedule.map((entry, i) => (
        <View key={i} style={styles.entryRow}>
          <Text style={styles.entryText}>
            {entry.date}, {entry.day} ({entry.shift})
          </Text>
          <TouchableOpacity onPress={() => onRemove(i)}>
            <Ionicons name="close-circle-outline" size={18} color={colors.danger} />
          </TouchableOpacity>
        </View>
      ))}
      {schedule.length === 0 && <Text style={styles.empty}>Flexible - no schedule set</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.sm,
    color: colors.textMuted,
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  shiftRow: { flexDirection: "row", gap: spacing.sm, marginBottom: spacing.sm },
  shiftBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    alignItems: "center",
  },
  shiftBtnActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  shiftBtnText: {
    fontFamily: typography.fontFamily.bold,
    color: colors.text,
    fontSize: typography.size.sm,
  },
  shiftBtnTextActive: { color: colors.white },
  addDateBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    alignSelf: "flex-start",
    marginBottom: spacing.sm,
  },
  addDateBtnText: {
    color: colors.primary,
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.sm,
  },
  entryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.xs,
  },
  entryText: { fontFamily: typography.fontFamily.regular, color: colors.text, fontSize: typography.size.sm },
  empty: { color: colors.textMuted, fontFamily: typography.fontFamily.regular, fontSize: typography.size.sm },
});