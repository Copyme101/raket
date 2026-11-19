import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { colors, radius, spacing, typography } from "../../theme/theme";

type SkillsEditorProps = {
  skills: string[];
  onAdd: (skill: string) => void;
  onRemove: (skill: string) => void;
  editable?: boolean;
};

export default function SkillsEditor({
  skills,
  onAdd,
  onRemove,
  editable = true,
}: SkillsEditorProps) {
  const [showInput, setShowInput] = useState(false);
  const [value, setValue] = useState("");

  const submit = () => {
    if (!value.trim()) return;
    onAdd(value.trim());
    setValue("");
    setShowInput(false);
  };

  return (
    <View>
      <View style={styles.headerRow}>
        <Text style={styles.label}>SKILLS</Text>
        {editable && (
          <TouchableOpacity onPress={() => setShowInput((s) => !s)}>
            <Ionicons
              name={showInput ? "close-circle-outline" : "add-circle-outline"}
              size={22}
              color={colors.primary}
            />
          </TouchableOpacity>
        )}
      </View>

      {showInput && (
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Add a skill"
            placeholderTextColor={colors.textMuted}
            value={value}
            onChangeText={setValue}
            onSubmitEditing={submit}
          />
          <TouchableOpacity style={styles.addBtn} onPress={submit}>
            <Text style={styles.addBtnText}>Add</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.wrap}>
        {skills.map((skill) => (
          <View key={skill} style={styles.chip}>
            <Text style={styles.chipText}>{skill}</Text>
            {editable && (
              <TouchableOpacity onPress={() => onRemove(skill)}>
                <Ionicons
                  name="close-circle"
                  size={16}
                  color={colors.primaryDark}
                />
              </TouchableOpacity>
            )}
          </View>
        ))}
        {skills.length === 0 && (
          <Text style={styles.empty}>No skills added yet</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  label: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.sm,
    color: colors.textMuted,
    letterSpacing: 0.5,
  },
  inputRow: { flexDirection: "row", gap: spacing.sm, marginBottom: spacing.sm },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.text,
  },
  addBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    justifyContent: "center",
  },
  addBtnText: {
    color: colors.white,
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.sm,
  },
  wrap: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.primaryTint,
    borderRadius: radius.pill,
    paddingVertical: 6,
    paddingHorizontal: spacing.md,
  },
  chipText: {
    color: colors.primaryDark,
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.sm,
  },
  empty: {
    color: colors.textMuted,
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.sm,
  },
});
